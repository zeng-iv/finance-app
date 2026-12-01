from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="A-Share Predictor API",
    description="多模态机器交互课程作业：前后端分离 A 股涨跌预测接口",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health", tags=["System"], summary="健康检查")
async def health_check():
    return {"status": "ok"}


@app.get(
    "/api/predict/{stock_code}",
    tags=["Prediction"],
    summary="获取股票上涨概率预测",
    description="输入 6 位数字 A 股股票代码，返回模拟上涨概率与预测方向",
)
async def get_prediction(stock_code: str):
    if not (stock_code.isdigit() and len(stock_code) == 6):
        raise HTTPException(status_code=400, detail="Invalid 6-digit A-share stock code")
    return {
        "stock_code": stock_code,
        "price": 10.5,
        "prediction": "上涨",
        "probability": 0.65,
    }
