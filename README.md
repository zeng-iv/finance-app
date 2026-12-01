# A-Share Predictor（前后端分离 Web 原型）

多模态机器交互课程作业：基于 **React (Vite + Tailwind CSS v4 + Recharts)** 与 **FastAPI** 的前后端分离 A 股涨跌预测原型，完整跑通「前端输入 6 位股票代码 -> 后端校验并返回模拟预测 -> 前端图表与卡片展示」链路。

## 目录结构

```text
finance-app/
├── api/
│   └── index.py           # Vercel Python Serverless 入口（复用 backend.main.app）
├── backend/
│   ├── main.py            # FastAPI 服务（/api/health、/api/predict/{stock_code}、/docs）
│   └── requirements.txt   # 后端依赖
├── frontend/
│   ├── src/App.jsx        # React 前端界面与接口调用
│   ├── src/index.css      # Tailwind CSS v4 样式入口
│   └── package.json       # 前端依赖与脚本
├── requirements.txt       # Vercel 根目录 Python 依赖
├── vercel.json            # Vercel 前后端一体化部署配置
└── report.tex             # 一页纸学术范式报告源文件
```

## 本地启动与验证

### 1. 启动后端（FastAPI）

如果本机 `python` 指向 Microsoft Store 占位程序，请使用独立 Python 环境（例如 Anaconda）：

```powershell
cd backend
C:\Users\22267\anaconda3\python.exe -m uvicorn main:app --reload --port 8000
```

- 健康检查：`http://127.0.0.1:8000/api/health`
- 接口测试：`http://127.0.0.1:8000/api/predict/600519`
- Swagger 文档：`http://127.0.0.1:8000/docs`

### 2. 启动前端（React + Vite）

```powershell
cd frontend
npm install
npm run dev
```

打开 `http://localhost:5173/`，输入 `600519` 或 `000001` 点击 **Analyze**（或按回车）即可看到后端返回的模拟预测结果与趋势图。

## 推送到 GitHub

1. 在 GitHub 新建一个公开空仓库（例如 `finance-app`，不要勾选初始化 README）。
2. 在项目根目录执行：

```powershell
git branch -M main
git remote add origin https://github.com/<你的用户名>/<你的仓库名>.git
git push -u origin main
```

## 一键部署到 Vercel（前后端同域公网访问）

本项目已内置 `vercel.json`、`requirements.txt` 与 `api/index.py`：

1. 登录 [Vercel](https://vercel.com/)，点击 **Add New -> Project**。
2. 选择刚刚推送的 GitHub 仓库，保持默认根目录（`.`），点击 **Deploy**。
3. 部署完成后即可获得公网链接：
   - 前端页面：`https://<你的项目>.vercel.app/`
   - 预测接口：`https://<你的项目>.vercel.app/api/predict/600519`
   - 接口文档：`https://<你的项目>.vercel.app/docs`

> 如需将后端单独部署在 Render，可将 Render 启动命令设为 `uvicorn backend.main:app --host 0.0.0.0 --port $PORT`，并在 Vercel 环境变量中设置 `VITE_API_BASE_URL=https://<你的Render域名>` 后重新部署。
