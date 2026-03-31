# FastAPI 应用主入口
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from modules import gen_video, edit_video, tts_module, translation, tag_title

app = FastAPI(title="视爆AI智能视频后端")

# 配置 CORS 以支持前端跨域访问
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 在生产环境中应该指定具体的前端域名
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    """
    首页测试服务。
    """
    return {"msg": "AIVideo 视爆AI 后端服务启动成功！"}

# AI主模块接口注册（各模块细节分开实现，便于维护拓展）
app.include_router(gen_video.router, prefix="/generate")
app.include_router(edit_video.router, prefix="/edit")
app.include_router(tts_module.router, prefix="/tts")
app.include_router(translation.router, prefix="/translate")
app.include_router(tag_title.router, prefix="/tagtitle")
