from sqlalchemy import Column, Integer, String, ForeignKey, Numeric
from database import Base

class Vendor(Base):
    __tablename__ = "vendors"

    id = Column(Integer, primary_key=True)
    name = Column(String)
    contact = Column(String)
    rating = Column(Integer)


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True)
    name = Column(String)
    sku = Column(String)
    unit_price = Column(Numeric)
    stock_level = Column(Integer)


class PurchaseOrder(Base):
    __tablename__ = "purchaseorders"

    id = Column(Integer, primary_key=True)
    reference_no = Column(String)
    vendor_id = Column(Integer, ForeignKey("vendors.id"))
    total_amount = Column(Numeric)
    status = Column(String)

class POItem(Base):
    __tablename__ = "po_items"

    id = Column(Integer, primary_key=True)
    po_id = Column(Integer, ForeignKey("purchaseorders.id"))
    product_id = Column(Integer, ForeignKey("products.id"))
    quantity = Column(Integer)
    price = Column(Numeric)