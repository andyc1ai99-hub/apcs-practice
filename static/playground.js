/**
 * APCS 學習小幫手 - 程式練習器 (Python Playground)
 * 包含：Monaco Editor (Python 3)、最多 3 組 APCS 輸入範例測資、結果輸出、
 * 智慧錯誤說明與建議修改方向（引導式學習，嚴格不提供詳解程式碼）、
 * 以及實作題小老師指引整合。
 */

// ==========================================
// 1. 預設 APCS 題型與測資庫 (最多 3 組範例)
// ==========================================
const APCS_PLAYGROUND_PRESETS = {
    empty: {
        title: '自由空白練習',
        code: `# APCS Python 自由程式練習器
# 提示：右側提供最多 3 組輸入範例資料格，可使用 input() 或 sys.stdin.read() 讀取測資

import sys

def main():
    # 請在此撰寫你的 Python 程式碼
    data = sys.stdin.read().split()
    if not data:
        print("（尚無輸入資料）")
        return
    print("讀入元素數量：", len(data))
    print("讀入內容：", data)

if __name__ == '__main__':
    main()
`,
        samples: [
            { input: 'Hello APCS 2026', expected: "讀入元素數量： 3\n讀入內容： ['Hello', 'APCS', '2026']" },
            { input: '10 20 30 40 50', expected: "讀入元素數量： 5\n讀入內容： ['10', '20', '30', '40', '50']" },
            { input: 'test sample 3', expected: "讀入元素數量： 3\n讀入內容： ['test', 'sample', '3']" }
        ]
    },
    apcs_sum: {
        title: '【APCS 經典入門】兩數相加與倍數判斷',
        code: `# 【APCS 經典入門】兩數相加與倍數判斷
# 題目說明：
# 輸入兩個整數 A 與 B。第一行輸出兩數總和，第二行若總和為 3 的倍數輸出 'Yes'，否則輸出 'No'。

import sys

def solve():
    tokens = sys.stdin.read().split()
    if len(tokens) < 2:
        return
    a = int(tokens[0])
    b = int(tokens[1])
    total = a + b
    print(total)
    if total % 3 == 0:
        print("Yes")
    else:
        print("No")

if __name__ == '__main__':
    solve()
`,
        samples: [
            { input: '12 6', expected: '18\nYes' },
            { input: '7 3', expected: '10\nNo' },
            { input: '0 9', expected: '9\nYes' }
        ]
    },
    apcs_grades: {
        title: '【APCS 實作基礎】成績指標與及格統計',
        code: `# 【APCS 實作基礎】成績指標與及格統計
# 題目說明：
# 第一行輸入學生人數 N，第二行輸入 N 個成績 (0~100)。
# 請由小到大輸出排序後的成績。
# 下一行輸出不及格成績中的最高分（若全及格印 'best case'），
# 最後一行輸出及格成績中的最低分（若全不及格印 'worst case'）。

import sys

def solve():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    n = int(tokens[0])
    grades = [int(x) for x in tokens[1:n+1]]
    grades.sort()
    print(*(grades))
    
    fails = [g for g in grades if g < 60]
    passes = [g for g in grades if g >= 60]
    
    if fails:
        print(max(fails))
    else:
        print("best case")
        
    if passes:
        print(min(passes))
    else:
        print("worst case")

if __name__ == '__main__':
    solve()
`,
        samples: [
            { input: '5\n85 60 45 92 78', expected: '45 60 78 85 92\n45\n60' },
            { input: '3\n70 80 90', expected: '70 80 90\nbest case\n70' },
            { input: '3\n30 40 50', expected: '30 40 50\n50\nworst case' }
        ]
    },
    apcs_palindrome: {
        title: '【APCS 字串處理】字串反轉與迴文檢測',
        code: `# 【APCS 字串處理】字串反轉與迴文檢測
# 題目說明：
# 輸入一個單字，第一行輸出其反轉字串；若其為迴文（正反讀相同）第二行輸出 'YES'，否則輸出 'NO'。

import sys

def solve():
    s = sys.stdin.read().strip()
    if not s:
        return
    rev = s[::-1]
    print(rev)
    if s == rev:
        print("YES")
    else:
        print("NO")

if __name__ == '__main__':
    solve()
`,
        samples: [
            { input: 'level', expected: 'level\nYES' },
            { input: 'apcs', expected: 'scpa\nNO' },
            { input: 'racecar', expected: 'racecar\nYES' }
        ]
    },
    apcs_triangle: {
        title: '【APCS 陣列枚舉】三角形判定與最大邊',
        code: `# 【APCS 陣列枚舉】三角形判定與最大邊
# 題目說明：
# 輸入三個正整數代表三邊長。先由小到大輸出三邊長。
# 若不能構成三角形輸出 'No'；直角三角形輸出 'Right'；銳角輸出 'Acute'；鈍角輸出 'Obtuse'。

import sys

def solve():
    nums = [int(x) for x in sys.stdin.read().split()]
    if len(nums) < 3:
        return
    nums.sort()
    a, b, c = nums[0], nums[1], nums[2]
    print(a, b, c)
    if a + b <= c:
        print("No")
    elif a*a + b*b < c*c:
        print("Obtuse")
    elif a*a + b*b == c*c:
        print("Right")
    else:
        print("Acute")

if __name__ == '__main__':
    solve()
`,
        samples: [
            { input: '3 4 5', expected: '3 4 5\nRight' },
            { input: '1 1 3', expected: '1 1 3\nNo' },
            { input: '4 4 4', expected: '4 4 4\nAcute' }
        ]
    }
};

// ==========================================
// 2. 狀態管理
// ==========================================
let playgroundEditorInstance = null;
let playgroundActiveSampleIndex = 1; // 1, 2, 3
let playgroundLastRunInfo = {
    code: '',
    input: '',
    expected: '',
    output: '',
    error: '',
    success: true,
    ms: 0,
    matched: null
};

// ==========================================
// 3. 智慧錯誤說明引擎 (嚴格不提供詳解程式碼)
// ==========================================
/**
 * 深入解析 Python 執行錯誤或輸出比對不符
 * 輸出四個關鍵區塊：
 * 1. 錯誤類型判定
 * 2. 出錯位置標記 (行號與程式碼片段)
 * 3. 核心成因剖析 (白話解釋與思維盲點)
 * 4. 建議修改方向與自我檢查清單 (步驟化指引，嚴格禁止輸出完整解答代碼)
 */
function diagnosePythonError(code, inputData, outputOrError, expectedOutput) {
    const text = (outputOrError || '').trim();
    const hasException = /\b([A-Z][a-zA-Z0-9]*(?:Error|Exception))\b|Traceback|timed\s*out/i.test(text);

    // 解析出錯行號：優先取得最內層（最後一個）出錯行號，精準定位使用者代碼
    let errorLine = null;
    let lineCodeSnippet = '';
    const allLineMatches = [...text.matchAll(/File\s+"(?:<string>|[^"]*)",\s+line\s+(\d+)/gi)];
    if (allLineMatches.length > 0) {
        const lastMatch = allLineMatches[allLineMatches.length - 1];
        errorLine = parseInt(lastMatch[1], 10);
    } else {
        const fallbackMatch = text.match(/line\s+(\d+)/i);
        if (fallbackMatch) {
            errorLine = parseInt(fallbackMatch[1], 10);
        }
    }
    if (code && errorLine && !isNaN(errorLine)) {
        const lines = code.split('\n');
        if (errorLine >= 1 && errorLine <= lines.length) {
            lineCodeSnippet = lines[errorLine - 1].trim();
        }
    }

    // 擷取錯誤名稱
    let errorType = '執行錯誤';
    const errTypeMatch = text.match(/\b([A-Z][a-zA-Z0-9]*(?:Error|Exception))\b/);
    if (errTypeMatch) {
        errorType = errTypeMatch[1];
    } else if (/timed\s*out/i.test(text)) {
        errorType = 'TimeoutExpired (執行超時)';
    }

    let errorReason = '';
    let directionSteps = [];
    let selfChecklist = [];

    if (errorType.includes('SyntaxError')) {
        errorReason = '語法錯誤代表 Python 在閱讀這段程式時，發現符號不符合 Python 的文法規則。最常見的原因是「冒號 : 遺漏」、「括號或引號未成對閉合」或「使用了無效的運算子符號」。';
        directionSteps = [
            '檢查出錯行或前一行的結尾：在 `if`、`elif`、`else`、`for`、`while`、`def` 陳述句的最後，是否漏掉了冒號 `:`？',
            '檢查括號閉合：數一數圓括號 `()`、方括號 `[]` 與大括號 `{}` 是否左右數量完全對齊。',
            '檢查等號用法：條件判斷中的「相等比較」必須寫為兩個等號 `==`，單一個等號 `=` 是變數賦值。'
        ];
        selfChecklist = [
            '出錯行最右邊有加冒號嗎？',
            '每一組引號（單引號或雙引號）有成對結尾嗎？',
            '是否在同一行把多個陳述式接在一起而沒有換行？'
        ];
    } else if (errorType.includes('IndentationError')) {
        errorReason = '縮排錯誤是 Python 最具特色的語法要求。Python 依靠空白縮排來定義程式碼區塊（Block），當縮排層次不一致，或在冒號後下一行忘記縮排時就會引發此錯誤。';
        directionSteps = [
            '檢查縮排空格數：建議 APCS 練習全程統一使用「4 個空白字元」作為一層縮排，切勿混用 Tab 與空白鍵。',
            '檢查區塊對齊：同一層級的語句（例如同一個函式內的連續指派）必須嚴格垂直對齊。',
            '檢查冒號後的區塊：若在 `if` 或 `def` 後暫時不寫邏輯，請至少填寫一個 `pass`。'
        ];
        selfChecklist = [
            '冒號 `: ` 的下一行是否有往右縮排 4 個空白？',
            '是否有不小心混用 Tab 鍵與 Space 空白鍵？'
        ];
    } else if (errorType.includes('IndexError')) {
        errorReason = '索引越界錯誤（list index out of range）代表程式試圖存取清單中不存在的格子。在 APCS 中，這是因為題目的編號常是 1 到 N，但 Python 清單的合法索引是從 0 到 len-1。';
        directionSteps = [
            '印出長度驗證：在存取串列前，先使用 `print("串列長度:", len(your_list))` 檢查串列實際大小。',
            '檢查 0-based 索引：若題目輸入編號為 k，在 Python 中存取對應位置通常需要調整為 `k - 1`。',
            '檢查迴圈邊界：若串列長度為 n，迴圈請使用 `range(n)`；若寫成 `range(n + 1)` 或 `range(1, n + 1)` 且直接存取原索引，就會引發 IndexError。'
        ];
        selfChecklist = [
            '你的串列目前裡面有幾個元素？（如果串列是空的，直接存取 [0] 就會出錯）',
            '讀取輸入時是否漏讀了某一行，導致串列比預期還短？',
            '當迴圈跑到最後一輪時，索引值是否等於或大於串列長度？'
        ];
    } else if (errorType.includes('ValueError')) {
        errorReason = '數值型態轉換錯誤（例如 invalid literal for int()）通常發生在試圖把「非整數格式的字串」強行轉成整數 `int()` 時。在 APCS 常見於把空字串、換行符號或包含多個空白的字串一次轉型。';
        directionSteps = [
            '檢查測資讀取方式：若一行輸入包含多個整數（例如 "12 34 56"），不能直接 `int(input())`，必須先 `.split()` 拆開後再各自轉成整數。',
            '檢查讀取時是否有空行：在迴圈中讀取時，請確認讀入的字串經過 `.strip()` 後不是空字串再進行轉型。',
            '推薦使用 sys.stdin.read().split()：這會一次性將標準輸入依照所有空白與換行切分成元素，能有效避免讀到空行或格式錯位。'
        ];
        selfChecklist = [
            '這筆測資一行之中是只有一個數字，還是用空白隔開的多個數字？',
            '是否試圖把文字（如 "None" 或空字串 ""）強制轉成整數？'
        ];
    } else if (errorType.includes('TypeError')) {
        errorReason = '型態不相容錯誤代表你把兩種不支援該運算的型態放在一起操作，最常見的是「字串與整數相加」或「對 NoneType 進行下標/方法操作」。';
        directionSteps = [
            '檢查加號兩端：在 Python 中字串和整數不能直接用 `+` 相加。若要串接請用 `str(num)` 轉字串，或使用 f-string：`f"結果: {val}"`。',
            '檢查函式回傳值：是否有某個函式沒有寫 `return`，使得回傳值為 `None`，接著被其他程式碼當成串列或數字運算？',
            '使用 type() 偵錯：在出錯行之前插入 `print("變數型態:", type(x))` 確認型態是否符合預期。'
        ];
        selfChecklist = [
            '你的 input() 讀進來的是不是忘了用 int() 轉成數字就拿去做加減乘除？',
            '是否在非串列物件上使用了方括號 `[0]` 下標存取？'
        ];
    } else if (errorType.includes('ZeroDivisionError')) {
        errorReason = '除以零錯誤代表運算中的除數（分母）為 0，或取餘數運算 `%` 的右方運算元為 0。';
        directionSteps = [
            '追蹤除數來源：檢查當作分母的變數在什麼條件下會變成 0。',
            '邊界值保護：在執行除法或 `%` 之前，先加入條件判斷 `if divisor == 0:` 來處理特殊邊界情況。'
        ];
        selfChecklist = [
            '當輸入為 0 或串列元素個數為 0 時，分母是否可能為 0？'
        ];
    } else if (errorType.includes('NameError')) {
        errorReason = '未定義名稱錯誤代表 Python 找不到該變數或函式名稱。通常是「英文字母大小寫打錯」、「英文單字拼錯」或「在變數宣告之前就先使用了它」。';
        directionSteps = [
            '檢查拼字與大小寫：Python 對大小寫極為敏感，`Total` 與 `total` 是完全不同的兩個變數。',
            '檢查使用順序：確認變數賦值是否在被呼叫行的上方。'
        ];
        selfChecklist = [
            '變數名稱拼字正確嗎？是否少打了一個字母？',
            '是否使用了內建函式但把名字打錯了（例如 print 打成 prnt）？'
        ];
    } else if (errorType.includes('EOFError')) {
        errorReason = 'EOF（End Of File）錯誤代表測資已經讀到結尾，但程式仍繼續嘗試呼叫 `input()` 讀取下一行。在 APCS「多筆輸入直到檔案結尾」的題目中最常見。';
        directionSteps = [
            '改用 sys.stdin.read().split()：一次讀取所有內容，透過判斷 tokens 長度或索引來迭代，自然不會引發 EOF。',
            '加上 try...except EOFError：若使用 while True 配合 input()，請將 input() 放入 try 區塊，捕捉到 EOFError 時 break 跳出迴圈。'
        ];
        selfChecklist = [
            '題目是否有告知輸入共有幾筆？如果沒有給筆數，是否該改用 sys.stdin.read() 處理？'
        ];
    } else if (errorType.includes('Timeout')) {
        errorReason = '執行超時（Time Limit Exceeded）代表程式在規定時間內（本練習器上限 5 秒）沒有跑完。通常是「陷入了無窮迴圈（while 條件永遠為 True）」或「時間複雜度過高（例如 N=100,000 時寫了兩層巢狀迴圈）」。';
        directionSteps = [
            '檢查 while 迴圈終止條件：在 while 迴圈內部，控制終止的計數器變數是否有在每一輪正常遞增或改變？',
            '檢查迴圈是否有 break：某些特定出口是否因為條件永遠不成立而無法 break？',
            '時間複雜度評估：若 N 高達 10^5，O(N^2) 運算次數會達到 10^10，必然超時；請思考能否透過前綴和、字典（Hash Table）或雙指針優化到 O(N) 或 O(N log N)。'
        ];
        selfChecklist = [
            '迴圈內的變數是否有往結束條件邁進？',
            '手算一筆小測資，迴圈總共會跑幾次？'
        ];
    } else if (!hasException && expectedOutput && outputOrError.trim() !== expectedOutput.trim()) {
        // 邏輯比對不符
        errorType = '邏輯比對不相符 (Output Mismatch)';
        errorReason = '程式順利執行完畢且沒有當機，但產生的標準輸出與該範例的「預期輸出」內容不同。這代表演算法邏輯、輸出格式或邊界判定有盲點。';
        
        const actualTrimmed = outputOrError.trim();
        const expectedTrimmed = expectedOutput.trim();

        directionSteps = [
            '檢查格式細節：比對大小寫（例如 Yes 與 YES）、多餘或遺漏的空白、多印或少印換行符號。',
            '單步手算追蹤：拿這組輸入測資，用紙筆跟著你的程式邏輯一行一行手算變數值，找出在哪一步與題目預期產生分歧。',
            '邊界值判定：檢查條件判斷式中的比較符號是 `>` 還是 `>=`，極端相等時的邏輯是否有正確分流？'
        ];
        selfChecklist = [
            `實際輸出：${actualTrimmed.slice(0, 100)}`,
            `預期輸出：${expectedTrimmed.slice(0, 100)}`,
            '是否每一行輸出的順序顛倒了？',
            '是否有題目要求輸出的字詞拼錯？'
        ];
    } else {
        // 一般狀態或正常時點擊
        errorType = '程式健檢與思維檢查清單';
        errorReason = '目前程式尚未回報嚴重例外錯誤。若你在解題過程中感到疑惑，可參考下方的 APCS 核心實戰防禦心法：';
        directionSteps = [
            '邊界條件檢驗：思考當 N=0、N=1、輸入包含負數、所有數字全相等時，程式是否仍能正確運作？',
            '資料範圍確認：整數計算是否可能溢位？（Python 會自動轉大數，但注意浮點數精準度問題）',
            '演算法複雜度：確認單層/雙層迴圈的次數，是否能在 1 秒（約 10^7 次運算）內完成。'
        ];
        selfChecklist = [
            '是否已在右側切換範例 1、2、3 全部測試過一遍？',
            '是否有測試過題目可能出現的最小值與最大值？'
        ];
    }

    // 組合渲染 HTML（嚴格不給解答程式碼）
    let html = `
        <div class="error-callout">
            <h4 style="margin:0 0 6px; color:#991B1B;">🚨 錯誤類型診斷：<strong>${esc(errorType)}</strong></h4>
            <div style="font-size:0.9rem; color:#374151;">${esc(errorReason)}</div>
        </div>
    `;

    if (errorLine) {
        html += `
            <div style="margin: 10px 0; padding: 8px 12px; background: #FEF2F2; border-left: 4px solid #EF4444; border-radius: 4px;">
                <strong>📍 錯誤可能發生位置：</strong> 第 <span style="color:#B91C1C; font-weight:bold; font-size:1.05rem;">${errorLine}</span> 行
                ${lineCodeSnippet ? `<div style="margin-top:4px; font-family:monospace; background:#FFFFFF; padding:4px 8px; border-radius:4px; border:1px solid #FECACA; color:#1F2937;">${esc(lineCodeSnippet)}</div>` : ''}
            </div>
        `;
    }

    html += `
        <h4>🧭 建議修改方向與思維導引（💡 不破梗原則）：</h4>
        <ol style="margin-top:4px;">
            ${directionSteps.map(step => `<li>${esc(step)}</li>`).join('')}
        </ol>

        <h4>📋 自我檢核提問清單：</h4>
        <ul>
            ${selfChecklist.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>

        <div class="error-prohibition-notice">
            🛡️ <strong>小幫手自主學習守則：</strong> 本功能專注於引導思考與除錯技巧，【絕不直接提供完整詳解程式碼】。請依據上方線索動手修改程式，自己親手解決 Bug！
        </div>

        <div style="margin-top: 12px; text-align: right;">
            <button id="btn-ask-tutor-about-error" class="btn btn-secondary btn-sm" style="margin:0; background:#3B82F6; color:white; border-color:#3B82F6;">
                🤖 請 AI 小老師針對此錯誤深入引導對話 ↗
            </button>
        </div>
    `;

    return html;
}

// ==========================================
// 4. 程式碼執行器 (Pyodide 本地 + 後端 fallback)
// ==========================================
async function runPythonCodeSandbox(code, inputData) {
    // 優先嘗試本地 Pyodide
    if (typeof getPyodide === 'function') {
        try {
            const py = await getPyodide();
            py.globals.set("user_code", code);
            py.globals.set("user_input", inputData || '');
            
            const wrapper = `
import sys
import io
import traceback
import json

sys.stdin = io.StringIO(user_input)
captured_output = io.StringIO()
sys.stdout = captured_output

run_success = False
out_msg = ""
try:
    user_globals = {
        "__name__": "__main__",
        "__builtins__": __builtins__,
        "__doc__": None,
        "__package__": None
    }
    exec(user_code, user_globals)
    run_success = True
    out_msg = captured_output.getvalue()
except BaseException as e:
    out_msg = traceback.format_exc()
finally:
    sys.stdout = sys.__stdout__
    sys.stdin = sys.__stdin__

json.dumps({
    "success": run_success,
    "output": out_msg
})
`;
            const resultJson = await py.runPythonAsync(wrapper);
            const res = JSON.parse(resultJson);
            return {
                success: res.success,
                stdout: res.success ? res.output : '',
                stderr: res.success ? '' : res.output,
                output: res.output
            };
        } catch (e) {
            console.warn('[Playground] Pyodide 本地執行異常，切換至後端 /api/execute:', e);
        }
    }

    // 後端 /api/execute Fallback
    try {
        const apiUrl = (window.location.protocol === 'file:' ? 'http://127.0.0.1:8080' : '') + '/api/execute';
        const resp = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code: code, input_data: inputData || '' })
        });
        if (!resp.ok) {
            throw new Error(`後端服務回應錯誤 (狀態碼 ${resp.status})`);
        }
        const data = await resp.json();
        return {
            success: data.success,
            stdout: data.stdout || '',
            stderr: data.stderr || '',
            output: data.success ? data.stdout : data.stderr
        };
    } catch (err) {
        return {
            success: false,
            stdout: '',
            stderr: '系統執行錯誤：' + err.message,
            output: '系統執行錯誤：' + err.message
        };
    }
}

// ==========================================
// 5. Playground 主邏輯初始化
// ==========================================
function initPlayground() {
    const tabPlayground = document.getElementById('tab-playground');
    const playgroundSection = document.getElementById('playground-section');
    const btnExplainError = document.getElementById('btn-playground-explain-error');
    const errorCard = document.getElementById('playground-error-explanation');
    const errorContent = document.getElementById('playground-error-content');
    const btnCloseErrorCard = document.getElementById('btn-close-error-card');
    if (!tabPlayground || !playgroundSection) return;

    // 建立 Monaco 編輯器實例
    function ensureMonacoEditor() {
        if (playgroundEditorInstance) return;
        const container = document.getElementById('playground-editor-container');
        if (!container) return;

        if (typeof require !== 'undefined') {
            require(['vs/editor/editor.main'], function() {
                if (playgroundEditorInstance) return;
                playgroundEditorInstance = monaco.editor.create(container, {
                    value: APCS_PLAYGROUND_PRESETS.apcs_sum.code,
                    language: 'python',
                    theme: 'vs-dark',
                    automaticLayout: true,
                    fontSize: 14,
                    tabSize: 4,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    lineNumbers: 'on',
                    renderWhitespace: 'selection'
                });

                // 綁定快捷鍵 Ctrl+Enter / Cmd+Enter 快速執行
                playgroundEditorInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, function() {
                    executeActiveSample();
                });
            });
        }
    }

    // 切換至 Playground 頁面
    function openPlayground() {
        currentMode = 'playground';
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        tabPlayground.classList.add('active');

        // 隱藏其他所有主區塊
        [
            'welcome-section', 'tutorial-section', 'syntax-section',
            'mock-section', 'daily-section', 'debug-section',
            'problem-section', 'editor-section', 'problem-list', 'tutorial-menu'
        ].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add('hidden');
        });

        playgroundSection.classList.remove('hidden');

        // 初始化編輯器
        ensureMonacoEditor();
        if (playgroundEditorInstance) {
            setTimeout(() => {
                playgroundEditorInstance.layout();
            }, 50);
        }
    }

    tabPlayground.addEventListener('click', openPlayground);

    // 載入範例題型小按鈕與彈出選單
    const presetSelect = document.getElementById('playground-preset-select');
    const btnTogglePresets = document.getElementById('btn-toggle-presets');
    const presetsMenu = document.getElementById('playground-presets-menu');

    if (btnTogglePresets && presetsMenu) {
        btnTogglePresets.addEventListener('click', (e) => {
            e.stopPropagation();
            presetsMenu.classList.toggle('hidden');
        });

        document.querySelectorAll('.preset-menu-item').forEach(item => {
            item.addEventListener('click', () => {
                const key = item.dataset.preset;
                if (key) {
                    if (presetSelect) presetSelect.value = key;
                    loadPreset(key);
                }
                presetsMenu.classList.add('hidden');
            });
        });

        // 點擊選單外部自動關閉
        document.addEventListener('click', (e) => {
            if (!presetsMenu.contains(e.target) && e.target !== btnTogglePresets) {
                presetsMenu.classList.add('hidden');
            }
        });
    }

    if (presetSelect) {
        // 預設為 apcs_sum
        presetSelect.value = 'apcs_sum';
        loadPreset('apcs_sum');

        presetSelect.addEventListener('change', () => {
            loadPreset(presetSelect.value);
        });
    }

    function loadPreset(key) {
        const preset = APCS_PLAYGROUND_PRESETS[key] || APCS_PLAYGROUND_PRESETS.empty;
        if (playgroundEditorInstance) {
            playgroundEditorInstance.setValue(preset.code);
        }
        // 載入 3 組範例測資
        for (let i = 1; i <= 3; i++) {
            const s = preset.samples[i - 1] || { input: '', expected: '' };
            const inEl = document.getElementById(`playground-input-${i}`);
            const expEl = document.getElementById(`playground-expected-${i}`);
            if (inEl) inEl.value = s.input;
            if (expEl) expEl.value = s.expected;
        }

        // 清空輸出與錯誤卡片
        resetOutputBox();
        hideErrorCard();
    }

    // 3 組範例頁籤切換
    for (let i = 1; i <= 3; i++) {
        const tabBtn = document.getElementById(`tab-sample-${i}`);
        if (tabBtn) {
            tabBtn.addEventListener('click', () => {
                switchSampleTab(i);
            });
        }
    }

    function switchSampleTab(index) {
        playgroundActiveSampleIndex = index;
        for (let i = 1; i <= 3; i++) {
            const btn = document.getElementById(`tab-sample-${i}`);
            const panel = document.getElementById(`sample-panel-${i}`);
            if (btn) {
                if (i === index) {
                    btn.classList.add('active');
                    btn.textContent = `範例 ${i} 🎯`;
                } else {
                    btn.classList.remove('active');
                    btn.textContent = `範例 ${i}`;
                }
            }
            if (panel) {
                panel.classList.toggle('hidden', i !== index);
            }
        }
    }

    // 複製測資按鈕
    document.querySelectorAll('.btn-copy-sample').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const targetEl = document.getElementById(targetId);
            if (targetEl && targetEl.value) {
                navigator.clipboard.writeText(targetEl.value).then(() => {
                    const origText = btn.textContent;
                    btn.textContent = '✅ 已複製！';
                    setTimeout(() => { btn.textContent = origText; }, 1500);
                });
            }
        });
    });

    // 工具列按鈕
    const btnReset = document.getElementById('btn-playground-reset');
    if (btnReset) {
        btnReset.addEventListener('click', () => {
            if (confirm('確定要將程式碼重設為當前範本的初始狀態嗎？')) {
                const currentKey = presetSelect ? presetSelect.value : 'apcs_sum';
                loadPreset(currentKey);
            }
        });
    }

    const btnClearOut = document.getElementById('btn-playground-clear-output');
    if (btnClearOut) {
        btnClearOut.addEventListener('click', () => {
            resetOutputBox();
            hideErrorCard();
        });
    }

    const btnCopyCode = document.getElementById('btn-playground-copy-code');
    if (btnCopyCode) {
        btnCopyCode.addEventListener('click', () => {
            if (!playgroundEditorInstance) return;
            const code = playgroundEditorInstance.getValue();
            navigator.clipboard.writeText(code).then(() => {
                btnCopyCode.textContent = '✅ 已複製！';
                setTimeout(() => { btnCopyCode.textContent = '📋 複製代碼'; }, 1500);
            });
        });
    }

    // 重設輸出狀態
    function resetOutputBox() {
        const outEl = document.getElementById('playground-output-data');
        const badgeStatus = document.getElementById('playground-badge-status');
        const badgeTime = document.getElementById('playground-badge-time');
        const badgeMatch = document.getElementById('playground-badge-match');
        const errorBtn = document.getElementById('btn-playground-explain-error');

        if (outEl) {
            outEl.textContent = '點擊「執行當前範例測資」開始運行 Python 程式...';
            outEl.style.color = '#E2E8F0';
        }
        if (badgeStatus) {
            badgeStatus.className = 'status-tag status-idle';
            badgeStatus.textContent = '待執行';
        }
        if (badgeTime) badgeTime.classList.add('hidden');
        if (badgeMatch) badgeMatch.classList.add('hidden');
        if (errorBtn) errorBtn.classList.remove('pulse-highlight');
    }

    // 執行當前範例測資
    async function executeActiveSample() {
        if (!playgroundEditorInstance) return;

        const code = playgroundEditorInstance.getValue();
        const sampleIdx = playgroundActiveSampleIndex;
        const inputEl = document.getElementById(`playground-input-${sampleIdx}`);
        const expectedEl = document.getElementById(`playground-expected-${sampleIdx}`);
        const inputData = inputEl ? inputEl.value : '';
        const expected = expectedEl ? expectedEl.value : '';

        const outEl = document.getElementById('playground-output-data');
        const badgeStatus = document.getElementById('playground-badge-status');
        const badgeTime = document.getElementById('playground-badge-time');
        const badgeMatch = document.getElementById('playground-badge-match');
        const errorBtn = document.getElementById('btn-playground-explain-error');

        if (outEl) {
            outEl.textContent = `[範例 ${sampleIdx}] Python 程式執行中...`;
            outEl.style.color = '#CBD5E1';
        }
        if (badgeStatus) {
            badgeStatus.className = 'status-tag status-running';
            badgeStatus.textContent = '⏳ 執行中...';
        }
        if (badgeMatch) badgeMatch.classList.add('hidden');

        const startTime = performance.now();
        const result = await runPythonCodeSandbox(code, inputData);
        const elapsed = Math.round(performance.now() - startTime);

        if (badgeTime) {
            badgeTime.textContent = `${elapsed} ms`;
            badgeTime.classList.remove('hidden');
        }

        // 記錄執行資訊
        playgroundLastRunInfo = {
            code: code,
            input: inputData,
            expected: expected,
            output: result.output,
            error: result.stderr,
            success: result.success,
            ms: elapsed,
            matched: null
        };

        if (result.success) {
            if (outEl) {
                outEl.textContent = result.stdout || '（程式執行完畢，無任何輸出）';
                outEl.style.color = '#E2E8F0';
            }
            if (badgeStatus) {
                badgeStatus.className = 'status-tag status-success';
                badgeStatus.textContent = '✅ 執行成功';
            }

            // 預期輸出比對
            if (expected && expected.trim()) {
                const isMatch = result.stdout.trim() === expected.trim();
                playgroundLastRunInfo.matched = isMatch;
                if (badgeMatch) {
                    badgeMatch.classList.remove('hidden');
                    if (isMatch) {
                        badgeMatch.className = 'status-tag status-match-pass';
                        badgeMatch.textContent = `🎯 範例 ${sampleIdx} 輸出相符`;
                    } else {
                        badgeMatch.className = 'status-tag status-match-fail';
                        badgeMatch.textContent = `❌ 範例 ${sampleIdx} 輸出不符`;
                        if (errorBtn) errorBtn.classList.add('pulse-highlight');
                    }
                }
            } else {
                if (errorBtn) errorBtn.classList.remove('pulse-highlight');
            }
        } else {
            if (outEl) {
                outEl.textContent = result.stderr || result.output;
                outEl.style.color = '#FCA5A5';
            }
            if (badgeStatus) {
                badgeStatus.className = 'status-tag status-error';
                badgeStatus.textContent = '❌ 執行錯誤';
            }
            // 亮起錯誤說明按鈕呼吸燈，提醒學生點擊
            if (errorBtn) errorBtn.classList.add('pulse-highlight');
        }
    }

    const btnRun = document.getElementById('btn-playground-run');
    if (btnRun) {
        btnRun.addEventListener('click', executeActiveSample);
    }

    // ⚡ 一鍵批次測試所有 3 組範例
    const btnRunAll = document.getElementById('btn-playground-run-all');
    if (btnRunAll) {
        btnRunAll.addEventListener('click', async () => {
            if (!playgroundEditorInstance) return;
            const code = playgroundEditorInstance.getValue();
            const outEl = document.getElementById('playground-output-data');
            const badgeStatus = document.getElementById('playground-badge-status');
            const badgeTime = document.getElementById('playground-badge-time');
            const badgeMatch = document.getElementById('playground-badge-match');

            if (outEl) {
                outEl.textContent = '⚡ 正在依序測試 3 組 APCS 範例測資...\n';
                outEl.style.color = '#CBD5E1';
            }
            if (badgeStatus) {
                badgeStatus.className = 'status-tag status-running';
                badgeStatus.textContent = '⚡ 批次測試中';
            }

            let report = '==================================================\n';
            report += '🧪 APCS 範例測資批次測試報告 (共 3 組)\n';
            report += '==================================================\n\n';

            let passCount = 0;
            let totalTested = 0;
            const startTimeAll = performance.now();

            for (let i = 1; i <= 3; i++) {
                const inEl = document.getElementById(`playground-input-${i}`);
                const expEl = document.getElementById(`playground-expected-${i}`);
                const inputVal = inEl ? inEl.value : '';
                const expectedVal = expEl ? expEl.value : '';

                if (!inputVal && !expectedVal) continue; // 跳過全空範例
                totalTested++;

                const t0 = performance.now();
                const res = await runPythonCodeSandbox(code, inputVal);
                const tElapsed = Math.round(performance.now() - t0);

                report += `【範例 ${i}】(耗時: ${tElapsed} ms)\n`;
                report += `輸入 (stdin):\n${inputVal || '（無輸入）'}\n`;

                if (res.success) {
                    const actualOut = res.stdout.trim();
                    report += `實際輸出 (stdout):\n${actualOut || '（無輸出）'}\n`;
                    if (expectedVal && expectedVal.trim()) {
                        const isMatch = actualOut === expectedVal.trim();
                        if (isMatch) {
                            passCount++;
                            report += `測資比對: ✅ 與預期輸出完全相符\n`;
                        } else {
                            report += `測資比對: ❌ 與預期輸出不符\n預期輸出為:\n${expectedVal.trim()}\n`;
                        }
                    } else {
                        passCount++;
                        report += `狀態: ✅ 執行完畢 (未設定預期輸出)\n`;
                    }
                } else {
                    report += `狀態: ❌ 發生錯誤 (Runtime Error)\n錯誤訊息:\n${res.stderr}\n`;
                }
                report += '--------------------------------------------------\n';
            }

            const totalTime = Math.round(performance.now() - startTimeAll);
            report += `\n🎯 驗收總結：${passCount} / ${totalTested} 組範例驗證通過！ (總耗時: ${totalTime} ms)\n`;

            if (outEl) {
                outEl.textContent = report;
                outEl.style.color = passCount === totalTested ? '#D1FAE5' : '#FEE2E2';
            }
            if (badgeStatus) {
                badgeStatus.className = passCount === totalTested ? 'status-tag status-success' : 'status-tag status-error';
                badgeStatus.textContent = passCount === totalTested ? `✅ 全部通過 (${passCount}/${totalTested})` : `⚠️ 部分未通過 (${passCount}/${totalTested})`;
            }
            if (badgeTime) {
                badgeTime.textContent = `${totalTime} ms`;
                badgeTime.classList.remove('hidden');
            }
            if (badgeMatch) badgeMatch.classList.add('hidden');
        });
    }

    // 🔍 錯誤說明與建議修改方向按鈕 (Playground 端)
    function showErrorCard() {
        if (!errorCard || !errorContent) return;
        const code = playgroundEditorInstance ? playgroundEditorInstance.getValue() : '';
        const sampleIdx = playgroundActiveSampleIndex;
        const inputVal = document.getElementById(`playground-input-${sampleIdx}`)?.value || '';
        const expectedVal = document.getElementById(`playground-expected-${sampleIdx}`)?.value || '';
        const currentOutput = playgroundLastRunInfo.output || document.getElementById('playground-output-data')?.textContent || '';

        const html = diagnosePythonError(code, inputVal, currentOutput, expectedVal);
        errorContent.innerHTML = html;
        errorCard.classList.remove('hidden');
        if (btnExplainError) btnExplainError.classList.remove('pulse-highlight');

        // 綁定「🤖 請 AI 小老師針對此錯誤深入引導對話」
        const askAiBtn = document.getElementById('btn-ask-tutor-about-error');
        if (askAiBtn) {
            askAiBtn.addEventListener('click', () => {
                triggerAiTutorWithContext(code, inputVal, currentOutput);
            });
        }
    }

    function hideErrorCard() {
        if (errorCard) errorCard.classList.add('hidden');
    }

    if (btnExplainError) {
        btnExplainError.addEventListener('click', () => {
            const isHidden = errorCard && errorCard.classList.contains('hidden');
            if (isHidden) {
                showErrorCard();
            } else {
                hideErrorCard();
            }
        });
    }

    if (btnCloseErrorCard) {
        btnCloseErrorCard.addEventListener('click', hideErrorCard);
    }

    // ==========================================
    // 6. 實作題小老師指引橫幅 (Tutor Guidance Ribbon)
    // ==========================================
    const tutorExpandCard = document.getElementById('tutor-guide-expand-card');
    const tutorExpandTitle = document.getElementById('tutor-expand-title');
    const tutorExpandBody = document.getElementById('tutor-expand-body');
    const btnTutorClose = document.getElementById('btn-tutor-expand-close');

    function showTutorGuide(title, bodyMarkdown) {
        if (!tutorExpandCard || !tutorExpandTitle || !tutorExpandBody) return;
        tutorExpandTitle.textContent = title;
        if (typeof marked !== 'undefined' && typeof marked.parse === 'function') {
            tutorExpandBody.innerHTML = marked.parse(bodyMarkdown);
        } else {
            tutorExpandBody.innerHTML = `<pre>${esc(bodyMarkdown)}</pre>`;
        }
        tutorExpandCard.classList.remove('hidden');
    }

    const btnTutorStep = document.getElementById('btn-tutor-step-guide');
    if (btnTutorStep) {
        btnTutorStep.addEventListener('click', () => {
            const content = `
### 🧭 APCS 實作題破題 4 步心法
1. **第一步：看清輸入輸出規格與範圍**
   - 數字範圍多大？（例如 $N \le 100$ 可以用雙層迴圈 $O(N^2)$；若 $N \le 10^5$ 只能用 $O(N)$ 或 $O(N \log N)$）。
   - 輸入是單行、多行還是持續讀到 EOF？
2. **第二步：拿範例小測資動筆手算**
   - 盲目直接寫 code 容易陷在細節裡；先用紙筆模擬每一步變數的變化。
3. **第三步：由淺入深設計資料結構**
   - 先用清單（list）、字典（dict）或集合（set）儲存關鍵狀態。
   - 清楚規劃「迴圈的每一輪要維護什麼」。
4. **第四步：本地邊界測試**
   - 檢查 $N=1$、全相同元素、極大數等極端測資。
`;
            showTutorGuide('🧭 解題 4 步心法', content);
        });
    }

    const btnTutorEdge = document.getElementById('btn-tutor-edge-cases');
    if (btnTutorEdge) {
        btnTutorEdge.addEventListener('click', () => {
            const content = `
### 🧪 APCS 經典必測邊界測資清單 (Edge Cases)
每次送出程式之前，自己手動在右側範例資料格測這幾組邊界：
- **最小規模邊界**：$N=1$、$N=0$ 或空輸入，程式是否會因索引越界當機？
- **極值測試**：所有數字都是 $0$、或包含負數、或達到最大範圍值。
- **全同測資**：串列中的元素全部相同（例如 \`[5, 5, 5, 5]\`），排序或比較邏輯是否正常？
- **逆序排列**：由大到小的極端狀況，迴圈終止條件是否漏算了最後一項？
- **無解或特殊狀態**：如題目要求的 \`best case\` / \`worst case\` / \`No\`，是否有專門的 \`if-else\` 處理？
`;
            showTutorGuide('🧪 經典邊界測資檢查清單', content);
        });
    }

    const btnTutorDebug = document.getElementById('btn-tutor-debug-mindset');
    if (btnTutorDebug) {
        btnTutorDebug.addEventListener('click', () => {
            const content = `
### 🎯 APCS 5 招找 Bug 除錯思維
1. **活用 print 追蹤變數**：在關鍵迴圈前後加上 \`print("目前 i:", i, "變數值:", x)\`，看數值是否如你所想地跳動。
2. **謹防 0-based 與 1-based 錯位**：題目編號 1 號同學在 Python 清單裡是第 0 格！
3. **檢查型態轉換**：用 \`input()\` 讀進來的全都是**字串**，要算術運算務必記得加 \`int()\`。
4. **確認 EOF 終止**：若輸入筆數未定，使用 \`sys.stdin.read().split()\` 最為安全穩健。
5. **別急著猜答案**：先看懂錯誤訊息的行號與 Exception 類型，循線追蹤！
`;
            showTutorGuide('🎯 找 Bug 除錯思維', content);
        });
    }

    if (btnTutorClose) {
        btnTutorClose.addEventListener('click', () => {
            if (tutorExpandCard) tutorExpandCard.classList.add('hidden');
        });
    }

    // 呼叫 AI 小老師進行本題引導
    function triggerAiTutorWithContext(code, inputVal, errorOut) {
        const aiChatBtn = document.getElementById('ai-chat-btn');
        const aiPanel = document.getElementById('ai-chat-panel');
        const aiInput = document.getElementById('ai-chat-input');
        const aiSend = document.getElementById('btn-ai-chat-send');

        if (aiPanel && aiPanel.classList.contains('hidden')) {
            if (aiChatBtn) aiChatBtn.click();
        }

        const query = `【程式練習器發問】小老師您好！我在程式練習器執行時遇到問題：\n程式碼如下：\n\`\`\`python\n${code.slice(0, 300)}\n\`\`\`\n輸入測資：\n${inputVal}\n輸出/錯誤：\n${errorOut.slice(0, 200)}\n\n請以蘇格拉底教學法指引我盲點，先不要直接給我解答程式碼，謝謝！`;

        if (aiInput) {
            aiInput.value = query;
            aiInput.focus();
        }
    }

    const btnTutorAskAi = document.getElementById('btn-tutor-ask-ai');
    if (btnTutorAskAi) {
        btnTutorAskAi.addEventListener('click', () => {
            const code = playgroundEditorInstance ? playgroundEditorInstance.getValue() : '';
            const sampleIdx = playgroundActiveSampleIndex;
            const inputVal = document.getElementById(`playground-input-${sampleIdx}`)?.value || '';
            const outVal = document.getElementById('playground-output-data')?.textContent || '';
            triggerAiTutorWithContext(code, inputVal, outVal);
        });
    }

    // ==========================================
    // 7. 實作題 (Prog) 界面連動：錯誤說明與傳送至練習器
    // ==========================================
    // (1) 實作題「🔍 錯誤說明與改善方向」按鈕 (支援居中浮空視窗)
    const btnProgExplain = document.getElementById('btn-prog-explain-error');
    const progErrorCard = document.getElementById('prog-error-explanation');
    const progErrorContent = document.getElementById('prog-error-content');
    const btnCloseProgError = document.getElementById('btn-close-prog-error-card');

    const progErrorModal = document.getElementById('prog-error-modal');
    const progErrorModalContent = document.getElementById('prog-error-modal-content');
    const btnCloseProgErrorModal = document.getElementById('btn-close-prog-error-modal');
    const btnCloseProgErrorModalBtm = document.getElementById('btn-close-prog-error-modal-bottom');

    window.closeProgErrorModal = function() {
        if (progErrorModal) progErrorModal.classList.add('hidden');
    };

    if (btnCloseProgErrorModal) btnCloseProgErrorModal.addEventListener('click', window.closeProgErrorModal);
    if (btnCloseProgErrorModalBtm) btnCloseProgErrorModalBtm.addEventListener('click', window.closeProgErrorModal);

    if (btnProgExplain) {
        btnProgExplain.addEventListener('click', () => {
            const code = typeof editor !== 'undefined' && editor ? editor.getValue() : '';
            const inputVal = document.getElementById('input-data')?.value || '';
            const outVal = document.getElementById('output-data')?.textContent || '';
            const expected = window.currentExpectedOutput || '';

            const html = diagnosePythonError(code, inputVal, outVal, expected);

            // 1. 同步填充並開啟居中浮空視窗 (保證任何分割視窗或小螢幕均完整可見)
            if (progErrorModal && progErrorModalContent) {
                progErrorModalContent.innerHTML = html;
                progErrorModal.classList.remove('hidden');

                const modalAskAi = progErrorModal.querySelector('#btn-ask-tutor-about-error');
                if (modalAskAi) {
                    modalAskAi.addEventListener('click', () => {
                        window.closeProgErrorModal();
                        triggerAiTutorWithContext(code, inputVal, outVal);
                    });
                }
            }

            // 2. 同步更新底層卡片相容性
            if (progErrorCard && progErrorContent) {
                progErrorContent.innerHTML = html;
                progErrorCard.classList.remove('hidden');
                const askAi = progErrorCard.querySelector('#btn-ask-tutor-about-error');
                if (askAi) {
                    askAi.addEventListener('click', () => {
                        triggerAiTutorWithContext(code, inputVal, outVal);
                    });
                }
            }
        });
    }

    if (btnCloseProgError && progErrorCard) {
        btnCloseProgError.addEventListener('click', () => {
            progErrorCard.classList.add('hidden');
        });
    }

    // (2) 實作題「🚀 移至程式練習器」按鈕
    const btnSendToPlayground = document.getElementById('btn-send-to-playground');
    if (btnSendToPlayground) {
        btnSendToPlayground.addEventListener('click', () => {
            const code = typeof editor !== 'undefined' && editor ? editor.getValue() : '';
            const currentProblemTitle = document.getElementById('problem-title')?.textContent || '實作題自訂測試';

            // 讀取當前題目的範例輸入
            let samplesToLoad = [];
            if (typeof sampleInputs !== 'undefined' && Array.isArray(sampleInputs) && sampleInputs.length > 0) {
                for (let i = 0; i < Math.min(3, sampleInputs.length); i++) {
                    samplesToLoad.push({
                        input: sampleInputs[i] || '',
                        expected: (typeof sampleOutputs !== 'undefined' && sampleOutputs[i]) ? sampleOutputs[i] : ''
                    });
                }
            } else {
                const currentIn = document.getElementById('input-data')?.value || '';
                samplesToLoad.push({ input: currentIn, expected: window.currentExpectedOutput || '' });
            }

            // 開啟練習器
            openPlayground();

            // 填入程式碼
            if (playgroundEditorInstance && code) {
                playgroundEditorInstance.setValue(`# 題目：${currentProblemTitle}\n\n` + code);
            }

            // 填入範例測資
            for (let i = 1; i <= 3; i++) {
                const s = samplesToLoad[i - 1] || { input: '', expected: '' };
                const inEl = document.getElementById(`playground-input-${i}`);
                const expEl = document.getElementById(`playground-expected-${i}`);
                if (inEl) inEl.value = s.input;
                if (expEl) expEl.value = s.expected;
            }

            // 切換回範例 1
            switchSampleTab(1);
            resetOutputBox();
            hideErrorCard();
        });
    }

    // ==========================================
    // 8. 支援 URL Deep Link 與自動展示 (e.g. ?tab=playground)
    // ==========================================
    const urlParams = new URLSearchParams(window.location.search);
    const hash = window.location.hash;
    const isPlaygroundRequested = urlParams.get('tab') === 'playground' || hash === '#playground';

    if (isPlaygroundRequested) {
        setTimeout(() => {
            openPlayground();

            const presetKey = urlParams.get('preset');
            if (presetKey && APCS_PLAYGROUND_PRESETS[presetKey]) {
                if (presetSelect) presetSelect.value = presetKey;
                loadPreset(presetKey);
            }

            const runMode = urlParams.get('run');
            if (runMode === 'batch' && btnRunAll) {
                setTimeout(() => btnRunAll.click(), 600);
            } else if (runMode === 'single' && btnRun) {
                setTimeout(() => btnRun.click(), 600);
            }

            if (urlParams.get('test_error') === '1') {
                const buggyCode = `# APCS 練習程式（故意包含 IndexError 與邏輯瑕疵）\nimport sys\ngrades = [45, 60, 78, 85, 92]\n# 錯誤：存取索引 10（超出範圍，合法索引為 0~4）\nprint("第 10 名成績：", grades[10])\n`;
                if (playgroundEditorInstance) playgroundEditorInstance.setValue(buggyCode);
                setTimeout(async () => {
                    if (btnRun) await executeActiveSample();
                    setTimeout(() => {
                        if (btnExplainError) showErrorCard();
                    }, 500);
                }, 600);
            }

            const tutorType = urlParams.get('tutor');
            if (tutorType === 'step' && btnTutorStep) {
                setTimeout(() => btnTutorStep.click(), 500);
            } else if (tutorType === 'edge' && btnTutorEdge) {
                setTimeout(() => btnTutorEdge.click(), 500);
            }
        }, 400);
    }
}

// 頁面載入完成後初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPlayground);
} else {
    initPlayground();
}
