from fastapi import APIRouter, UploadFile, File, Form

router = APIRouter()

@router.post("/")
def generate_video(main_image: UploadFile = File(...), detail_images: list[UploadFile] = [], product_desc: str = Form(...)):
    """
    上传主图/商详图/文案，智能生成视频（脚本生成合成与配音）
    """
    # TODO: 调用AI多模态模型 GPT-4V/Claude 3 Vision
    # TODO: 文生图补充，调用Stable Diffusion远程服务
    # TODO: 调用TTS/Videosynth 合成
    return {"status": "waiting", "msg": "生成中（AI服务后续填充）"}
