from fastapi import APIRouter, Form

router = APIRouter()

@router.post("/")
def translate_text(text: str = Form(...), target_langs: str = Form('en,es,fr,ar')):
    """
    输入文本/字幕，自动多语翻译（以逗号分隔多种语言）
    """
    # TODO: LLM/AI翻译API，返回多语文本
    return {"results": [], "msg": "翻译服务占位"}
