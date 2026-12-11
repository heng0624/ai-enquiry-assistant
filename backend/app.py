from flask import Flask, request, jsonify
from flask_cors import CORS
from ai_service import generate_ai_reply
import traceback
import os
from database import (
    init_db,
    create_enquiry,
    get_all_enquiries,
    get_enquiry_by_id,
    update_enquiry
)

app = Flask(__name__)

# Allow local Next.js frontend to communicate with Flask
# Allow local frontend and deployed Vercel frontend
allowed_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://192.168.0.7:3000",
    "http://192.168.0.194:3000",
]

# Add the deployed frontend URL from the environment variable
frontend_url = os.environ.get("FRONTEND_URL")

if frontend_url:
    allowed_origins.append(frontend_url.rstrip("/"))

CORS(
    app,
    resources={
        r"/api/*": {
            "origins": allowed_origins
        }
    }
)

# Initialize SQLite database
init_db()


# --------------------------------------------------
# 1. HEALTH CHECK
# --------------------------------------------------

@app.route("/api/health", methods=["GET"])
def health():

    return jsonify({
        "status": "success",
        "message": "AI Enquiry Assistant API is running!"
    })


# --------------------------------------------------
# 2. CUSTOMER SUBMITS ENQUIRY
# --------------------------------------------------

@app.route("/api/enquiries", methods=["POST"])
def submit_enquiry():

    data = request.get_json(silent=True) or {}

    customer_name = data.get("customer_name", "").strip()
    email = data.get("email", "").strip()
    subject = data.get("subject", "").strip()
    message = data.get("message", "").strip()

    if not customer_name or not subject or not message:

        return jsonify({
            "status": "error",
            "message": "Name, subject and message are required."
        }), 400

    enquiry_id = create_enquiry(
        customer_name,
        email,
        subject,
        message
    )

    return jsonify({
        "status": "success",
        "message": "Enquiry submitted successfully.",
        "enquiry_id": enquiry_id
    }), 201


# --------------------------------------------------
# 3. ADMIN RETRIEVES ALL ENQUIRIES
# --------------------------------------------------

@app.route("/api/enquiries", methods=["GET"])
def list_enquiries():

    enquiries = get_all_enquiries()

    results = []

    for item in enquiries:

        results.append({
            "id": str(item["id"]),
            "name": item["customer_name"],
            "email": item["email"] or "",
            "subject": item["subject"],
            "message": item["message"],
            "aiResponse": item["ai_response"] or "",
            "receivedAt": item["created_at"],
            "status": item["status"].capitalize()
        })

    return jsonify(results)


# --------------------------------------------------
# 4. ADMIN RETRIEVES ONE ENQUIRY
# --------------------------------------------------

@app.route("/api/enquiries/<int:enquiry_id>", methods=["GET"])
def get_single_enquiry(enquiry_id):

    enquiry = get_enquiry_by_id(enquiry_id)

    if not enquiry:

        return jsonify({
            "status": "error",
            "message": "Enquiry not found."
        }), 404

    return jsonify({
        "id": str(enquiry["id"]),
        "name": enquiry["customer_name"],
        "email": enquiry["email"] or "",
        "subject": enquiry["subject"],
        "message": enquiry["message"],
        "aiResponse": enquiry["ai_response"] or "",
        "receivedAt": enquiry["created_at"],
        "status": enquiry["status"].capitalize()
    })


# --------------------------------------------------
# 5. ADMIN APPROVES OR REJECTS AI RESPONSE
# --------------------------------------------------

@app.route(
    "/api/enquiries/<int:enquiry_id>/decision",
    methods=["PATCH"]
)
def decide_enquiry(enquiry_id):

    data = request.get_json(silent=True) or {}

    response = data.get("response", "").strip()
    status = data.get("status", "").strip().lower()

    if status not in ["approved", "rejected"]:

        return jsonify({
            "status": "error",
            "message": "Invalid decision."
        }), 400

    if status == "approved" and not response:

        return jsonify({
            "status": "error",
            "message": "Approved response cannot be empty."
        }), 400

    updated = update_enquiry(
        enquiry_id,
        response,
        status
    )

    if not updated:

        return jsonify({
            "status": "error",
            "message": "Enquiry not found."
        }), 404

    return jsonify({
        "status": "success",
        "message": f"Enquiry {status} successfully."
    })


@app.route(
    "/api/enquiries/<int:enquiry_id>/generate-response",
    methods=["POST"]
)
def generate_response(enquiry_id):
    enquiry = get_enquiry_by_id(enquiry_id)

    if not enquiry:
        return jsonify({
            "error": "Enquiry not found."
        }), 404

    try:
        result = generate_ai_reply(
            enquiry["subject"],
            enquiry["message"]
        )

        ai_response = result["aiResponse"]

        # Save the generated response as Pending
        update_enquiry(
            enquiry_id,
            ai_response,
            "pending"
        )

        return jsonify({
            "message": "AI response generated successfully.",
            "aiResponse": ai_response,
            "faqSources": result["faqSources"],
            "needsHumanReview": result["needsHumanReview"],
            "sourceCount": result["sourceCount"]
        }), 200

    except Exception as e:
       print("\n========== AI GENERATION ERROR ==========")
       traceback.print_exc()
       print("=========================================\n")

       return jsonify({
        "error": str(e)
    }), 500

# --------------------------------------------------
# START FLASK SERVER
# --------------------------------------------------

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )
