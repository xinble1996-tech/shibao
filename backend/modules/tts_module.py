from fastapi import APIRouter, Form

router = APIRouter()

@router.post("/")
def tts_generate(text: str = Form(...), lang: str = Form('zh')):
    """
    输入文本，自动TTS多语音频
    """
    # TODO: 对接TTS合成API
    return {"audio_url": None, "msg": "TTS生成（需补充TTS服务接入）"}
