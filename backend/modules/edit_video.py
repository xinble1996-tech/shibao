from fastapi import APIRouter, UploadFile, File, Form

router = APIRouter()

@router.post("/")
def edit_video(video_file: UploadFile = File(...), edit_rules: str = Form(...)):
    """
    自动按主旨分段粗剪，ASR转字幕，按规则删改/插入文本或片段，高亮卖点
    """
    # TODO: whisper等ASR自动分段
    # TODO: LLM分析内容自动分段
    # TODO: 规则型内容删除与插入（代码留接口）
    return {"status": "waiting", "msg": "编辑中（AI服务后续填充）"}
