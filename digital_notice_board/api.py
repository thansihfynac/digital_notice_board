
import frappe

@frappe.whitelist()
def get_dashboard():
    return {
        "customers": frappe.db.count("Customer"),
        "items": frappe.db.count("Item"),
        "invoices": frappe.db.count("Sales Invoice")
    }
