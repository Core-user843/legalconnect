# LegalConnect lawyer marketplace

This is the Django implementation of the supplied LegalConnect website. It
keeps the original public-site assets and adds database-backed marketplace
flows:

- Email/password registration for clients and lawyers.
- Clients are logged into a protected dashboard with their saved profile.
- Lawyer applications remain hidden until a staff admin approves them.
- The public “View profile” buttons use the selected lawyer database ID and
  open only that lawyer’s profile.
- Admin staff can approve/reject applications, edit lawyer profile fields, and
  change the public profile page heading, subheading, and verification notice.
- Clients can request appointments, pay after acceptance, cancel requests, and
  exchange messages with the lawyer.
- Lawyers can accept/decline/complete requests, publish services, edit their
  public profile, and reply to clients.
- The original LegalConnect lawyer records are seeded into the marketplace
  database as approved profiles, while all new lawyer registrations still
  require staff approval.
- The staff dashboard keeps the original dark/gold LegalConnect presentation
  and includes Manage Web CRUD screens for homepage, browse, team, profile,
  and legal-library records.

## Run locally

```bash
python -m venv .venv
# Linux/macOS
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Open:

- Marketplace: `http://127.0.0.1:8000/`
- Staff approval panel: `http://127.0.0.1:8000/admin37/`
- Django admin: `http://127.0.0.1:8000/admin/`

Create a staff user with `createsuperuser`, then use that account at
`/admin37/`. A lawyer must register, wait for approval, and then log in again
before the lawyer dashboard becomes available.

## Payments

The included payment action creates a real `Payment` database record and
marks it paid with a `DEMO-...` transaction reference so the complete booking
flow can be tested without storing card data. For production, replace the
`client.pay_appointment` demo block with a hosted Stripe/Razorpay checkout
and verify the gateway webhook before marking the record paid.