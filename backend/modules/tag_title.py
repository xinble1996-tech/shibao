from fastapi import APIRouter, Form

router = APIRouter()

@router.post("/")
def gen_tags_titles(product_info: str = Form(...)):
    """
    输入商品信息/视频摘要，生成标题&热门标签
    """
    # TODO: 对接LLM生成标题/标签API
    return {"titles": [], "tags": [], "msg": "标签/标题服务占位"}
