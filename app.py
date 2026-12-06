from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Product Catalog API",
    description="API для каталога товаров",
    version="1.0.0"
)

# Разрешаем запросы от React (Vite)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Модель товара
class Product(BaseModel):
    id: int
    title: str
    price: float


# Модель создания товара
class ProductCreate(BaseModel):
    title: str
    price: float


# Временная база данных
products: list[Product] = [
    Product(id=1, title="Палетка теней:", price=3500),
    Product(id=2, title="Помада для губ:", price=800),
    Product(id=3, title="Тушь:", price=400),
]


# Главная страница
@app.get("/")
def root():
    return {"message": "Product Catalog API is running"}


# Получить список товаров
@app.get("/products", response_model=list[Product])
def get_products():
    return products


# Получить товар по ID
@app.get("/products/{product_id}", response_model=Product)
def get_product(product_id: int):
    for product in products:
        if product.id == product_id:
            return product

    from fastapi import HTTPException
    raise HTTPException(
        status_code=404,
        detail="Товар не найден"
    )


# Создать товар
@app.post("/products", response_model=Product)
def create_product(data: ProductCreate):
    new_id = max(
        (product.id for product in products),
        default=0
    ) + 1

    product = Product(
        id=new_id,
        title=data.title,
        price=data.price
    )

    products.append(product)

    return product


# Удалить товар
@app.delete("/products/{product_id}")
def delete_product(product_id: int):
    for index, product in enumerate(products):
        if product.id == product_id:
            products.pop(index)
            return {"message": "Товар удалён"}

    from fastapi import HTTPException
    raise HTTPException(
        status_code=404,
        detail="Товар не найден"
    )
