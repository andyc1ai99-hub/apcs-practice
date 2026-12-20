import argparse
import html
import json
import re
from pathlib import Path
from urllib.parse import urljoin

import requests
from bs4 import BeautifulSoup


BASE_URL = "https://zerojudge.tw/"
API_URL = urljoin(BASE_URL, "ShowProblem.api")


def html_to_text(html):
    soup = BeautifulSoup(html or "", "html.parser")
    for br in soup.find_all("br"):
        br.replace_with("\n")
    text = soup.get_text("\n")
    text = re.sub(r"\n[ \t]+", "\n", text)
    text = re.sub(r"[ \t]+\n", "\n", text)
    return re.sub(r"\n{3,}", "\n\n", text).strip()


def normalize_sample_for_display(text):
    return (text or "").replace("\r\n", "\n").replace("\r", "\n")


def extract_images(html):
    soup = BeautifulSoup(html or "", "html.parser")
    return [urljoin(BASE_URL, image.get("src")) for image in soup.find_all("img") if image.get("src")]


def make_preview_html(html_fragment):
    soup = BeautifulSoup(html_fragment or "", "html.parser")
    for image in soup.find_all("img"):
        if image.get("src"):
            image["src"] = urljoin(BASE_URL, image["src"])
    return str(soup)


def preview_block(title, original_html, parsed_text):
        return f"""
        <section class="compare-section">
            <h2>{html.escape(title)}</h2>
            <div class="compare-grid">
                <div class="panel source-panel">
                    <h3>ZeroJudge 原始結構</h3>
                      <div class="rendered-content">{make_preview_html(original_html) or '<em>空白</em>'}</div>
                    <details><summary>查看原始 HTML</summary><pre>{html.escape(original_html or '')}</pre></details>
                </div>
                <div class="panel parsed-panel">
                    <h3>擷取後顯示文字</h3>
                    <pre>{html.escape(parsed_text or '')}</pre>
                </div>
            </div>
        </section>
        """


def render_preview_html(result):
        original = result["original"]
        parsed = result["parsed"]
        input_html = preview_block("輸入說明", original["input_html"], parsed["input_text"])
        output_html = preview_block("輸出說明", original["output_html"], parsed["output_text"])
        samples = ""
        for index, (original_input, original_output, parsed_input, parsed_output) in enumerate(
                zip(
                        original["sample_inputs"],
                        original["sample_outputs"],
                        parsed["sample_inputs"],
                        parsed["sample_outputs"],
                ),
                1,
        ):
                samples += f"""
                <section class="compare-section">
                    <h2>範例 {index}</h2>
                    <div class="compare-grid">
                        <div class="panel source-panel">
                            <h3>原始範例輸入</h3>
                            <pre class="sample-text">{html.escape(normalize_sample_for_display(original_input))}</pre>
                        </div>
                        <div class="panel parsed-panel">
                            <h3>擷取後範例輸入</h3>
                            <pre class="sample-text">{html.escape(normalize_sample_for_display(parsed_input))}</pre>
                        </div>
                        <div class="panel source-panel">
                            <h3>原始範例輸出</h3>
                            <pre class="sample-text">{html.escape(normalize_sample_for_display(original_output))}</pre>
                        </div>
                        <div class="panel parsed-panel">
                            <h3>擷取後範例輸出</h3>
                            <pre class="sample-text">{html.escape(normalize_sample_for_display(parsed_output))}</pre>
                        </div>
                    </div>
                </section>
                """
        images = "".join(
                f'<li><a href="{html.escape(url)}" target="_blank">{html.escape(url)}</a></li>'
                for url in result["assets"]["image_urls"]
        ) or "<li>沒有圖片</li>"
        return f"""<!doctype html>
<html lang="zh-TW">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>ZeroJudge 預覽：{html.escape(result['problem_id'])}</title>
    <style>
        :root {{ color-scheme: light; font-family: "Segoe UI", sans-serif; color: #1f2937; background: #f3f4f6; }}
        body {{ max-width: 1400px; margin: 0 auto; padding: 24px; }}
        header {{ background: white; padding: 20px 24px; border: 1px solid #d1d5db; border-radius: 8px; margin-bottom: 20px; }}
        h1, h2, h3 {{ margin-top: 0; }}
        h1 {{ margin-bottom: 8px; }}
        h2 {{ border-bottom: 2px solid #4f46e5; padding-bottom: 8px; }}
        .meta {{ color: #4b5563; }}
        .compare-section {{ background: white; padding: 20px; border: 1px solid #d1d5db; border-radius: 8px; margin-bottom: 20px; }}
        .compare-grid {{ display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 16px; }}
        .panel {{ min-width: 0; border: 1px solid #d1d5db; border-radius: 6px; padding: 16px; background: #fafafa; }}
        .panel h3 {{ font-size: 1rem; color: #4b5563; }}
        .rendered-content {{ background: white; padding: 12px; overflow-x: auto; min-height: 40px; }}
        .rendered-content img {{ max-width: 100%; height: auto; }}
        pre {{ white-space: pre-wrap; overflow-wrap: anywhere; font-family: Consolas, monospace; line-height: 1.4; margin: 0; }}
        pre.sample-text {{ line-height: 1.2; }}
        details {{ margin-top: 12px; }}
        details pre {{ color: #4b5563; font-size: .85rem; background: #eef2f7; padding: 10px; }}
        a {{ color: #4f46e5; }}
        @media (max-width: 800px) {{ .compare-grid {{ grid-template-columns: 1fr; }} body {{ padding: 12px; }} }}
    </style>
</head>
<body>
    <header>
        <h1>{html.escape(result['problem_id'])}. {html.escape(result['title'])}</h1>
        <div class="meta">這是單筆擷取預覽，尚未匯入正式題庫。<br>
            <a href="{html.escape(result['source_url'])}" target="_blank">開啟 ZeroJudge 原題</a>
        </div>
        <p>標籤：{html.escape(', '.join(result['tags']))}</p>
    </header>
    <section class="compare-section">
        <h2>題目內容</h2>
        <div class="panel source-panel"><div class="rendered-content">{make_preview_html(original['content_html']) or '<em>沒有純文字內容，可能是圖片題。</em>'}</div></div>
        <h3>圖片資產</h3><ul>{images}</ul>
    </section>
    {input_html}
    {output_html}
    {samples}
</body>
</html>
"""


def fetch_problem(problem_id):
    response = requests.get(
        API_URL,
        params={"problemid": problem_id},
        headers={
            "Accept": "application/json",
            "User-Agent": "APCS-Practice-Importer/1.0",
            "Referer": urljoin(BASE_URL, f"ShowProblem?problemid={problem_id}"),
        },
        timeout=20,
    )
    response.raise_for_status()
    payload = response.json()
    if not payload.get("success") or "result" not in payload.get("data", {}):
        raise RuntimeError(f"ZeroJudge API 回應格式錯誤: {payload}")

    source = payload["data"]["result"]
    fields = {
        "content": source.get("content", ""),
        "input": source.get("theinput", ""),
        "output": source.get("theoutput", ""),
    }
    sample_inputs = source.get("sampleinputs", [])
    sample_outputs = source.get("sampleoutputs", [])

    return {
        "source": "zerojudge",
        "source_url": urljoin(BASE_URL, f"ShowProblem?problemid={problem_id}"),
        "problem_id": source["problemid"],
        "title": source.get("title", ""),
        "tags": source.get("tags", []),
        "references": source.get("reference", []),
        "updated_at_ms": source.get("updatetimeMs"),
        "original": {
            "content_html": fields["content"],
            "input_html": fields["input"],
            "output_html": fields["output"],
            "sample_inputs": sample_inputs,
            "sample_outputs": sample_outputs,
        },
        "parsed": {
            "content_text": html_to_text(fields["content"]),
            "input_text": html_to_text(fields["input"]),
            "output_text": html_to_text(fields["output"]),
            "sample_inputs": [html_to_text(item) for item in sample_inputs],
            "sample_outputs": [html_to_text(item) for item in sample_outputs],
        },
        "assets": {
            "image_urls": extract_images(fields["content"]),
        },
    }


def main():
    parser = argparse.ArgumentParser(description="單筆擷取 ZeroJudge 題目，僅輸出預覽資料")
    parser.add_argument("problem_id", help="ZeroJudge 題號，例如 b266")
    parser.add_argument(
        "--output",
        type=Path,
        help="預覽 JSON 輸出路徑，預設為 data/zerojudge_preview_<題號>.json",
    )
    parser.add_argument(
        "--html-output",
        type=Path,
        help="可視化 HTML 預覽路徑，預設為同名的 .html 檔",
    )
    args = parser.parse_args()

    result = fetch_problem(args.problem_id)
    output_path = args.output or Path("data") / f"zerojudge_preview_{args.problem_id}.json"
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    html_path = args.html_output or output_path.with_suffix(".html")
    html_path.write_text(render_preview_html(result), encoding="utf-8")

    original = result["original"]
    print(f"已擷取：{result['problem_id']} {result['title']}")
    print(f"輸入段落：{original['input_html'].count('<p>')}，輸出段落：{original['output_html'].count('<p>')}")
    print(f"範例輸入：{len(original['sample_inputs'])} 組，範例輸出：{len(original['sample_outputs'])} 組")
    print(f"圖片資產：{len(result['assets']['image_urls'])} 個")
    print(f"預覽檔：{output_path}")
    print(f"可視化預覽：{html_path}")


if __name__ == "__main__":
    main()