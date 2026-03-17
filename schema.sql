CREATE TABLE Vendors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    contact VARCHAR(100),
    rating INT
);

CREATE TABLE Products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    sku VARCHAR(50),
    unit_price NUMERIC,
    stock_level INT
);

CREATE TABLE PurchaseOrders (
    id SERIAL PRIMARY KEY,
    reference_no VARCHAR(100),
    vendor_id INT REFERENCES Vendors(id),
    total_amount NUMERIC,
    status VARCHAR(50)
);

CREATE TABLE PO_Items (
    id SERIAL PRIMARY KEY,
    po_id INT REFERENCES PurchaseOrders(id),
    product_id INT REFERENCES Products(id),
    quantity INT,
    price NUMERIC
);
INSERT INTO Vendors (name,contact,rating)
VALUES
('Dell','dell@email.com',5),
('HP','hp@email.com',4),
('Lenovo','lenovo@email.com',4);

INSERT INTO Products (name,sku,unit_price,stock_level)
VALUES
('Laptop','LAP101',60000,10),
('Keyboard','KEY201',1200,50),
('Mouse','MOU301',800,40),
('Monitor','MON401',15000,20);