from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# 允许前端跨域访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/predict/{stock_code}")
async def get_prediction(stock_code: str):
    if not stock_code.isdigit():
        raise HTTPException(status_code=400, detail="Invalid stock code format")
    # Mock 数据
    return {
        "stock_code": stock_code,
        "price": 10.5,
        "prediction": "上涨",
        "probability": 0.65
    }
