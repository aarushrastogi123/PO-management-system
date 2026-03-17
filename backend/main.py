from fastapi import FastAPI
from sqlalchemy.orm import Session
from database import SessionLocal
import models
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
@app.get("/")
def home():
    return {"message": "PO Management API"}

@app.get("/vendors")
def get_vendors():
    db: Session = SessionLocal()
    vendors = db.query(models.Vendor).all()
    return vendors

@app.get("/products")
def get_products():
    db: Session = SessionLocal()
    products = db.query(models.Product).all()
    return products


@app.post("/create-po")
def create_po(data: dict):
    db: Session = SessionLocal()
    vendor_name = data["vendor_name"]
    # Find or create vendor
    vendor = db.query(models.Vendor).filter(models.Vendor.name == vendor_name).first()

    if not vendor:
        vendor = models.Vendor(
            name=vendor_name,
            contact="N/A",
            rating=5
        )
        db.add(vendor)
        db.commit()
        db.refresh(vendor)

    subtotal = 0
    po_items = []

    for item in data["items"]:

        product_name = item["product_name"]
        price = item["price"]
        quantity = item["quantity"]

        # Find or create product
        product = db.query(models.Product).filter(
            models.Product.name == product_name
        ).first()

        if not product:
            product = models.Product(
                name=product_name,
                sku="AUTO-"+product_name,
                unit_price=price,
                stock_level=0
            )
            db.add(product)
            db.commit()
            db.refresh(product)

        total = price * quantity
        subtotal += total

        po_items.append({
            "product_id": product.id,
            "quantity": quantity,
            "price": price
        })

    tax = subtotal * 0.05
    grand_total = subtotal + tax

    # Create purchase order
    po = models.PurchaseOrder(
        reference_no=data["reference_no"],
        vendor_id=vendor.id,
        total_amount=grand_total,
        status="Created"
    )

    db.add(po)
    db.commit()
    db.refresh(po)

    # Insert PO items
    for item in po_items:

        po_item = models.POItem(
            po_id=po.id,
            product_id=item["product_id"],
            quantity=item["quantity"],
            price=item["price"]
        )

        db.add(po_item)

    db.commit()

    return {"message": "PO created successfully"}
