// APCS Python 語法字典資料庫 (全面升級版)
// 自動生成，共收錄 70 個核心語法項目

window.APCS_SYNTAX = [
  {
    "category": "基礎與輸入輸出",
    "items": [
      {
        "name": "print() 格式化輸出",
        "scenario": "生活情境：就像廣播播報員把資料清楚唸給聽眾，可指定用什麼符號隔開（sep）、唸完後要不要換行（end）。",
        "code": "print(\"A\", \"B\", \"C\", sep=\"-\")\nprint(\"Loading...\", end=\"\")\nprint(\"Done!\")\n# 輸出：\n# A-B-C\n# Loading...Done!",
        "explain": "print() 預設以空白隔開多個參數，並在結尾自動換行。透過 sep 參數可自訂分隔符號，透過 end 參數可控制結尾字元（例如 end='' 不換行，或 end=' ' 用空白隔開）。",
        "mistake": "初學提醒與常見陷阱：\n1. sep 與 end 必須是字串，若寫成 sep=, 會引發 SyntaxError。\n2. APCS 題目對輸出格式要求極嚴格，若題目要求每行一個數字，最後一個數字多印了空格或少換行，可能會導致格式錯誤 (PE) 或解答錯誤 (WA)。"
      },
      {
        "name": "input() 單行字串輸入",
        "scenario": "生活情境：就像櫃檯人員請客人填寫一張表單，客人遞過來的一律是一整串「文字紙條」。",
        "code": "name = input()\nage = int(input())\nprint(f\"{name} 明年 {age + 1} 歲\")",
        "explain": "input() 會從標準輸入讀取一整行文字（直到換行符號為止），回傳的型別永遠是字串 (str)。若需要做加減乘除等數值計算，必須用 int() 或 float() 顯式轉換型別。",
        "mistake": "初學提醒與常見陷阱：\n最常見的致命錯誤是直接拿 input() 進行數值相加，例如 a = input(); b = input(); print(a + b)，若輸入 3 與 5 會得到 '35'（字串串接）而非 8。"
      },
      {
        "name": "map() 與單行多筆數值讀取",
        "scenario": "生活情境：工廠生產線的輸送帶，一整批原料經過加工機器（如 int），同時被塑造成規格統一的零件並裝箱。",
        "code": "# 讀取兩個數字\na, b = map(int, input().split())\n\n# 讀取一整列數字轉成串列\nnums = list(map(int, input().split()))\nprint(f\"a+b={a+b}, 串列長度={len(nums)}\")",
        "explain": "APCS 最核心的輸入模式：一行內有多個以空白隔開的整數。input().split() 先依空白切成字串串列，map(int, ...) 對每個字串套用 int() 轉換。解包給固定變數用 a, b = ...，多筆資料則用 list(...) 包裝成整數串列。",
        "mistake": "初學提醒與常見陷阱：\n1. map() 回傳的是疊代器 (iterator)，不能直接透過索引存取（如 nums[0] 會噴 TypeError: 'map' object is not subscriptable），需用 list() 轉型。\n2. 若輸入的數字個數與等號左邊的變數數量不符，會拋出 ValueError: not enough values to unpack 或 too many values to unpack。"
      },
      {
        "name": "多行讀入直到 EOF (sys.stdin.read)",
        "scenario": "生活情境：郵局收發室持續收信，直到送件員宣布「今天的信件全部送完了（End Of File）」。",
        "code": "import sys\n\n# 寫法一：一次讀取所有輸入並依空白切開（推薦 APCS 使用）\ninput_data = sys.stdin.read().split()\nif input_data:\n    nums = list(map(int, input_data))\n    print(f\"總共讀入 {len(nums)} 個數字，總和為 {sum(nums)}\")\n\n# 寫法二：while 迴圈搭配 try-except\n# while True:\n#     try:\n#         line = input()\n#     except EOFError:\n#         break",
        "explain": "APCS 題目經常不事先宣告總共有幾筆測資，而是持續輸入直到檔案結尾 (EOF)。使用 sys.stdin.read().split() 能一次將整個檔案內的所有空白/換行分隔 token 全部讀出，速度最快且最簡潔。",
        "mistake": "初學提醒與常見陷阱：\n使用 while True: line = input() 時若忘記寫 try ... except EOFError:，測資結束時會因拋出 EOFError 而直接造成執行時期錯誤 (RE)。"
      },
      {
        "name": "基本型別轉換 (int, float, str, bool)",
        "scenario": "生活情境：把不同幣別或度量衡換算成通用規格，水重量換算成體積、字串標籤換算成點數。",
        "code": "x = int(\"123\")\ny = float(\"3.14\")\ns = str(456)\nb1 = bool(0)       # False\nb2 = bool(\"hello\") # True\nprint(x, y, s, b1, b2)",
        "explain": "int(x) 將數值或整數字串轉為整數（會直接截斷小數點）；float(x) 轉為浮點數；str(x) 轉為字串；bool(x) 在數值為 0、空字串 ''、空容器 [] 時回傳 False，其餘回傳 True。",
        "mistake": "初學提醒與常見陷阱：\nint('3.14') 會直接引發 ValueError！因為字串內容含有小數點，非有效整數字串。若要將小數字串轉整數，必須先轉 float 再轉 int：int(float('3.14'))。"
      },
      {
        "name": "f-string 字串格式化與插值",
        "scenario": "生活情境：填空獎狀，在印好的底稿挖空格，把得獎人名字與分數直接填入。",
        "code": "name = \"小明\"\nscore = 95.678\nprint(f\"{name} 考了 {score:.2f} 分\")  # 保留兩位小數\nn = 7\nprint(f\"編號: {n:03d}\")               # 補零至三位數：007\nprint(f\"運算結果: 5 x 6 = {5 * 6}\")",
        "explain": "在引號前加上 f，即可在字串中的 {} 內直接放入變數或運算式。支援格式化語法：{val:.2f} 格式化浮點數小數位數，{val:04d} 整數靠右補零，{val:>10} 靠右對齊。",
        "mistake": "初學提醒與常見陷阱：\n1. 引號前漏打 f（變成印出純文字 '{name}'）。\n2. 在 Python 3.11 以前，f-string 大括號內若存取字典，內外引號不可相同（例如 f\"{d['key']}\" 外雙內單）。"
      }
    ]
  },
  {
    "category": "變數與運算",
    "items": [
      {
        "name": "多變數指定與交換 (a, b = b, a)",
        "scenario": "生活情境：雙手各自拿著蘋果和橘子，不用第三個盤子就能瞬間同時交換左右手的物品。",
        "code": "a, b = 10, 20\na, b = b, a  # 同步交換\nprint(f\"a = {a}, b = {b}\")  # a = 20, b = 10",
        "explain": "Python 的多重指定會先將等號右邊的值打包為元組 (Tuple)，再依序解包指定給左邊的變數。因此 a, b = b, a 可安全交換兩變數，完全不需要額外宣告暫存變數 temp。",
        "mistake": "初學提醒與常見陷阱：\n等號左邊的變數數量必須與右邊的值完全一致，否則會報 ValueError: too many values to unpack 或 not enough values to unpack。"
      },
      {
        "name": "整除與餘數 (// 與 %)",
        "scenario": "生活情境：分披薩！8 片披薩分給 3 個人，每人分得 8 // 3 = 2 片完整披薩，剩下 8 % 3 = 2 片留在盒子裡。",
        "code": "total = 25\nbox_size = 6\nboxes = total // box_size    # 4 箱\nleftover = total % box_size  # 剩 1 顆\nprint(f\"裝滿 {boxes} 箱，剩下 {leftover} 顆\")",
        "explain": "/ 是精確浮點數除法（即使整除也會回傳 float，如 4 / 2 = 2.0）；// 是整除（向下取整，捨去小數點）；% 是取餘數，常用於判斷奇偶性、輪流循環與分組。",
        "mistake": "初學提醒與常見陷阱：\n1. 除數不可為 0，否則會噴 ZeroDivisionError。\n2. 對負數取餘數時，Python 遵守向下取整原則：-7 // 3 = -3，-7 % 3 = 2，這與 C 語言（向零取整）不同，在座標計算時要特別注意！"
      },
      {
        "name": "乘方與開根號 (** 與 math.isqrt)",
        "scenario": "生活情境：細胞分裂（一變二、二變四、四變八）呈指數成長；或是計算正方形土地的邊長。",
        "code": "import math\npower = 2 ** 10        # 1024\nsqrt_val = 16 ** 0.5   # 4.0 (浮點數)\nexact_sqrt = math.isqrt(17) # 4 (整數開根號向下取整)\nprint(power, sqrt_val, exact_sqrt)",
        "explain": "a ** b 計算 a 的 b 次方；a ** 0.5 快速開根號（回傳 float）。在質數判定、因數枚舉或完全平方數檢查中，使用 math.isqrt(n) 能確保精準整數運算，不受浮點數精度誤差干擾。",
        "mistake": "初學提醒與常見陷阱：\n初學者常誤把 ^ 當作次方！在 Python 中 ^ 是「位元互斥或 (XOR)」，2 ^ 3 算出來是 1，不是 8！"
      },
      {
        "name": "邏輯運算與短路評估 (and, or, not)",
        "scenario": "生活情境：入場規則「有門票而且體溫正常」才可進場；「VIP 或者是工作人員」即可快速通關。",
        "code": "has_ticket = True\ntemp = 36.5\ncan_enter = has_ticket and temp < 37.5\nprint(\"准許入場:\", can_enter)\n\n# 短路特性：前項為 False，後項根本不會執行\ndef risky_check():\n    print(\"執行耗時檢查...\")\n    return True\nprint(False and risky_check())  # risky_check 不會被呼叫！",
        "explain": "and 兩者皆真才為真；or 任一為真即為真；not 反轉真偽。Python 具有「短路評估 (Short-circuit evaluation)」特性：A and B 若 A 為 False，則不會評估 B；A or B 若 A 為 True 也不會評估 B。",
        "mistake": "初學提醒與常見陷阱：\n不可寫 if x == 1 or 2:！這會永遠判定為 True，因為 2 是非零真值。正確寫法是 if x == 1 or x == 2: 或 if x in (1, 2):。"
      },
      {
        "name": "連續鏈式比較 (0 <= x < n)",
        "scenario": "生活情境：檢查學生成績是否在 0 到 100 分的合理範圍，或檢查棋盤座標是否在邊界內。",
        "code": "r, c = 2, 3\nR, C = 5, 5\n# 檢查 (r, c) 是否在 R x C 網格合法範圍內\nif 0 <= r < R and 0 <= c < C:\n    print(\"座標在邊界內，安全存取\")",
        "explain": "Python 支援數學上的連續比較式（Chained Comparison）。0 <= x < n 等同於 (0 <= x) and (x < n)，語法簡潔清晰，且中間的 x 只會被求值一次。",
        "mistake": "初學提醒與常見陷阱：\n串列的合法索引範圍是 0 到 len(a) - 1。寫成 0 <= x <= len(a) 會在邊界 x == len(a) 時引發 IndexError！"
      },
      {
        "name": "位元運算與奇偶檢查 (&, |, ^, <<, >>)",
        "scenario": "生活情境：一排開關燈號（二進位 0 與 1），透過開關遮罩快速檢查某一盞燈是否亮著。",
        "code": "n = 13  # 二進位 1101\n# 快速檢查奇偶性 (比 % 2 效能更好)\nis_odd = (n & 1) == 1\n# 乘以 2 與除以 2\nmult2 = n << 1  # 26 (等同 n * 2)\ndiv2 = n >> 1   # 6  (等同 n // 2)\nprint(f\"奇數: {is_odd}, 左移: {mult2}, 右移: {div2}\")",
        "explain": "& (AND)、| (OR)、^ (XOR)、~ (NOT)、<< (左移，每移 1 位乘以 2)、>> (右移，每移 1 位整除 2)。在 APCS 狀態壓縮 (Bitmask) 與二進位題目中廣泛應用。",
        "mistake": "初學提醒與常見陷阱：\n位元運算子的優先權低於比較運算子！例如 n & 1 == 1 實際等價於 n & (1 == 1) 即 n & 1。判斷奇偶務必加上括號寫成 (n & 1) == 1。"
      }
    ]
  },
  {
    "category": "流程控制",
    "items": [
      {
        "name": "if / elif / else 多向條件判斷",
        "scenario": "生活情境：交通號誌燈！紅燈停、綠燈行、黃燈減速，其他情況（如燈號故障閃爍）請格外小心。",
        "code": "score = 85\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelif score >= 70:\n    grade = \"C\"\nelse:\n    grade = \"F\"\nprint(f\"成績等第: {grade}\")",
        "explain": "由上而下依序檢查條件，一旦某個條件成立並執行其縮排區塊後，會直接跳出整個結構，後續條件一律跳過不判斷。if 後方條件運算式可免加括號，結尾需有冒號 :，內容需縮排。",
        "mistake": "初學提醒與常見陷阱：\n條件順序顛倒！若將寬鬆條件（如 if score >= 60:）寫在最上方，所有 80、90 分的人都會在第一關被攔截，永遠無法進到後續的高分分支。"
      },
      {
        "name": "for ... in range() 範圍計數迴圈",
        "scenario": "生活情境：體育老師指令：「跑操場從第 1 圈跑到第 5 圈，每跑 1 圈報數一次！」",
        "code": "for i in range(5):          # 0, 1, 2, 3, 4\n    print(i, end=\" \")\nprint()\nfor i in range(10, 0, -2):  # 10, 8, 6, 4, 2 (倒數跨步)\n    print(i, end=\" \")",
        "explain": "range(stop) 產生 0 到 stop-1 的數列；range(start, stop) 產生 start 到 stop-1；range(start, stop, step) 支援自訂步長與倒數（step < 0）。區間永遠遵守左閉右開 [start, stop)。",
        "mistake": "初學提醒與常見陷阱：\n右界不包含！想數到 10 必須寫 range(1, 11)。若倒數時計數忘記設定負步長（如 range(10, 1)），該序列會是空的，迴圈一次都不會執行。"
      },
      {
        "name": "for ... in iterable 容器元素走訪",
        "scenario": "生活情境：火車車長拿著票夾，依序走到每一節車廂查票，不需手動去數門牌號碼。",
        "code": "fruits = [\"蘋果\", \"香蕉\", \"芒果\"]\nfor fruit in fruits:\n    print(f\"水果: {fruit}\")\n\nword = \"APCS\"\nfor ch in word:\n    print(ch, end=\"-\")",
        "explain": "Python 的 for 迴圈可直接逐項走訪任何可疊代物件（串列、字串、元組、集合、字典鍵等），無須使用下標索引，程式更精簡易讀。",
        "mistake": "初學提醒與常見陷阱：\n絕對不要在 for x in a: 迴圈執行期間對 a 進行 a.remove(x) 或 a.append(x)！修改迭代中的容器會造成索引錯亂，引發漏巡或無窮迴圈。"
      },
      {
        "name": "while 條件迴圈與狀態變更",
        "scenario": "生活情境：打怪遊戲，只要「主角血量 > 0 且 怪物尚未被擊倒」，戰鬥就必須持續進行。",
        "code": "n = 12345\ndigit_sum = 0\nwhile n > 0:\n    digit_sum += n % 10  # 取得個位數\n    n //= 10              # 剝除個位數\nprint(\"各數位總和:\", digit_sum)",
        "explain": "只要條件為 True 就會反覆執行區塊，直到條件變為 False 為止。適合用於「無法事先預知重複次數」的演算法，例如二分搜尋、輾轉相除法、數位剝離等。",
        "mistake": "初學提醒與常見陷阱：\n忘記在迴圈內推進狀態（例如漏寫 n //= 10 或 i += 1），導致條件永遠為 True，陷入死迴圈引發超過執行時間 (TLE)。"
      },
      {
        "name": "break 與 continue 迴圈控制",
        "scenario": "生活情境：排隊買票。遇到插隊的直接取消其資格（continue 跳過），遇到票賣完了立刻拉下鐵門（break 中止）。",
        "code": "for num in range(1, 10):\n    if num % 2 == 0:\n        continue  # 跳過偶數，直接進入下一輪\n    if num > 7:\n        break     # 大於 7 立刻徹底跳出迴圈\n    print(num, end=\" \")  # 印出 1 3 5 7",
        "explain": "break 會強制終止當前最內層迴圈；continue 則是跳過當前迭代剩下的程式碼，直接進入迴圈的下一輪。",
        "mistake": "初學提醒與常見陷阱：\nbreak 只能跳出「最內層」的一層迴圈！若身處多層巢狀迴圈中，需搭配旗標變數 (flag) 或將迴圈包裝在函式內使用 return 來一次退出。"
      },
      {
        "name": "for ... else 搜尋無中斷結構",
        "scenario": "生活情境：在抽屜裡找鑰匙。翻遍了所有的抽屜（for 正常結束），如果都沒找到，最後嘆一口氣說「找不到」（else 觸發）；中途找到就 break。",
        "code": "nums = [2, 4, 6, 8]\ntarget = 5\nfor x in nums:\n    if x == target:\n        print(\"找到目標!\")\n        break\nelse:\n    print(\"整個串列都找過，沒找到目標！\")",
        "explain": "Python 獨有特性：當 for 或 while 迴圈「完整跑完、且中途完全沒有觸發 break」時，才會執行 else 區塊。常免除額外宣告 found 旗標變數的麻煩。",
        "mistake": "初學提醒與常見陷阱：\n請注意縮排！此 else 是與 for 平級，而非與內層的 if 平級。若迴圈被 break 提前跳出，else 區塊絕不會被執行。"
      }
    ]
  },
  {
    "category": "字串處理",
    "items": [
      {
        "name": ".split() 字串分割",
        "scenario": "生活情境：就像拿菜刀把長長的糖葫蘆依據竹籤切開，切成一顆一顆獨立的果實。",
        "code": "s = \"10  20   30\"\nparts = s.split()          # 預設自動合併多個連續空白\nprint(parts)               # ['10', '20', '30']\n\ncsv_data = \"cat,dog,bird\"\nprint(csv_data.split(\",\")) # ['cat', 'dog', 'bird']",
        "explain": "s.split(sep=None) 將字串切分為字串串列。如果不傳參數，會自動將連續的空白字元（包含空白、Tab、換行）視為單一分隔符，並自動去除首尾空白。",
        "mistake": "初學提醒與常見陷阱：\n切出來的元素永遠是「字串」！若要做數值運算，未轉 int 會噴 TypeError 或得到錯誤字串結果。另外 s.split(' ') 若遇到連續兩個空白會產生空字串 ''，通常不傳參數更穩健。"
      },
      {
        "name": ".join() 字串串接",
        "scenario": "生活情境：穿珍珠項鍊！用一條細線把一顆顆散落的珍珠串連起來，中間還能指定串上隔珠。",
        "code": "words = [\"APCS\", \"Python\", \"2026\"]\nline = \"-\".join(words)\nprint(line)  # \"APCS-Python-2026\"\n\nnums = [1, 2, 3]\n# 注意：數字必須先轉為 str\nnum_line = \" \".join(map(str, nums))\nprint(num_line)  # \"1 2 3\"",
        "explain": "separator.join(iterable) 以指定的分隔字串，將容器中的所有字串元素串接為一個新字串。效能遠高於在迴圈內使用 + 逐一累加字串。",
        "mistake": "初學提醒與常見陷阱：\n容器中的元素「全部必須是字串」！若有整數（如 ','.join([1, 2, 3])），會直接噴 TypeError: sequence item 0: expected str instance, int found。"
      },
      {
        "name": ".strip() 去除頭尾空白與換行",
        "scenario": "生活情境：拆網購包裹，撕除外包裝兩頭沾黏的膠帶與灰塵，只保留乾淨的商品本體。",
        "code": "raw = \"  \\t Hello World! \\n  \"\nclean = raw.strip()\nprint(f\"[{clean}]\")   # \"[Hello World!]\"\n\ns = \"###APCS###\"\nprint(s.strip(\"#\"))    # \"APCS\"",
        "explain": "strip() 移除字串開頭與結尾的所有空白字元（包括空格、\\n、\\r、\\t）。另有 lstrip() 僅移左側、rstrip() 僅移右側；可傳入指定字元集合進行移除。",
        "mistake": "初學提醒與常見陷阱：\nstrip() 只能去除「開頭與結尾」的字元，完全不會影響字串內部的空格！若要刪除中間的空格，應使用 s.replace(' ', '')。"
      },
      {
        "name": ".replace() 子字串替換",
        "scenario": "生活情境：文章校稿，用「尋找與取代」功能將全文中所有的錯字一鍵更正為正確字詞。",
        "code": "text = \"2024-05-20\"\nnew_text = text.replace(\"-\", \"/\")\nprint(new_text)  # \"2024/05/20\"\n\ns = \"banana\"\nprint(s.replace(\"a\", \"o\", 2))  # \"bonona\" (限制替換 2 次)",
        "explain": "s.replace(old, new, count=-1) 回傳將所有 old 子字串替換為 new 後的「全新字串」。可指定 count 限制最多替換次數。",
        "mistake": "初學提醒與常見陷阱：\n字串在 Python 中是「不可變物件 (Immutable)」！呼叫 text.replace('-', '/') 不會修改 text 本身，必須接回傳值：text = text.replace(...)。"
      },
      {
        "name": ".find() 與 .index() 子字串搜尋",
        "scenario": "生活情境：在通訊錄中翻查某個人的名字，找到時回報在第幾頁，找不到則標記未收錄。",
        "code": "s = \"apcs-python-exam\"\nprint(s.find(\"python\"))  # 5 (起始索引)\nprint(s.find(\"java\"))    # -1 (找不到)\n# s.index(\"java\")       # 找不到時會噴 ValueError",
        "explain": "s.find(sub) 回傳子字串第一次出現的索引；若不存在回傳 -1。s.index(sub) 功能相同，但若不存在會拋出 ValueError。若僅需檢查存在性，建議直接用 in（例如 if 'python' in s:）。",
        "mistake": "初學提醒與常見陷阱：\n切忌寫 if s.find('a'): 來判斷是否存在！若 'a' 剛好在索引 0，回傳 0 在布林判斷中會被當成 False！"
      },
      {
        "name": ".count() 子字串出現次數統計",
        "scenario": "生活情境：開票監票員在黑板上一邊唱票一邊畫正字標記，統計某位候選人總共獲得了多少張選票。",
        "code": "s = \"abracadabra\"\nprint(\"a 的次數:\", s.count(\"a\"))      # 5\nprint(\"abra 的次數:\", s.count(\"abra\")) # 2",
        "explain": "s.count(sub) 計算子字串在字串中出現的「不重疊」次數。串列 (list) 也原生支援 .count() 方法。",
        "mistake": "初學提醒與常見陷阱：\n.count() 計算的是「不重疊」匹配！例如 'aaaa'.count('aa') 結果是 2 而非 3。"
      },
      {
        "name": ".lower() 與 .upper() 大小寫轉換",
        "scenario": "生活情境：驗證碼比對或英文姓名登錄，統一先轉為小寫，避免因大小寫打錯而比對失敗。",
        "code": "cmd = \"Quit\"\nif cmd.lower() == \"quit\":\n    print(\"使用者選擇退出程式\")\n\ns = \"apcs 2026\"\nprint(s.upper())  # \"APCS 2026\"",
        "explain": "s.lower() 將所有英文字母轉為小寫；s.upper() 轉為大寫。非英文字元（數字、符號、中文）保持不變原樣輸出。",
        "mistake": "初學提醒與常見陷阱：\n字串不可變性：s.lower() 不會直接改變原變數 s 的值，必須寫成 s = s.lower() 重新賦值。"
      },
      {
        "name": ".startswith() 與 .endswith() 前後綴檢查",
        "scenario": "生活情境：檢查檔案副檔名是否為 .py，或檢查網址是否以 https:// 開頭的安全連線。",
        "code": "file = \"solution.py\"\nif file.endswith(\".py\"):\n    print(\"這是 Python 程式碼檔案\")\n\nurl = \"https://apcs.camp\"\nprint(\"安全協定:\", url.startswith(\"https://\"))\n# 支援元組傳入多個條件\nprint(file.endswith((\".py\", \".cpp\")))",
        "explain": "檢查字串是否以特定字串開頭或結尾，回傳布林值 (True/False)。參數可傳入元組，只要符合其中任一項即回傳 True。",
        "mistake": "初學提醒與常見陷阱：\n傳入多個候選條件時，必須用元組 (tuple) 包起來，例如 file.endswith(('.jpg', '.png'))，若傳入串列 list 會拋出 TypeError。"
      },
      {
        "name": ".isdigit() 與 .isalpha() 字元性質判定",
        "scenario": "生活情境：表單防呆驗證，確保年齡欄位全為純數字、姓名欄位全為純字母。",
        "code": "print(\"12345\".isdigit())   # True\nprint(\"12a45\".isdigit())   # False\nprint(\"APCS\".isalpha())     # True\nprint(\"APCS2026\".isalnum()) # True (字母或數字)",
        "explain": "isdigit() 檢查是否全為數字字元；isalpha() 檢查是否全為字母；isalnum() 檢查是否由字母或數字組成。",
        "mistake": "初學提醒與常見陷阱：\n負數字串如 '-15' 或小數字串 '3.14' 呼叫 isdigit() 都會回傳 False（因為含有負號與小數點）。"
      },
      {
        "name": "字串切片與反轉 (s[start:stop:step], s[::-1])",
        "scenario": "生活情境：錄影帶倒帶！把字串或串列從最後一個字元倒著播放回來，常用於回文 (Palindrome) 檢查。",
        "code": "s = \"ABCDEF\"\nprint(s[1:4])    # \"BCD\" (索引 1 到 3)\nprint(s[:3])     # \"ABC\" (前 3 個字元)\nprint(s[::2])    # \"ACE\" (間隔 2)\nprint(s[::-1])   # \"FEDCBA\" (字串極速反轉)",
        "explain": "切片語法 [start:stop:step]。start 預設為 0，stop 不包含，step 為負代表反向。s[::-1] 是 Python 最具代表性且最快的回文反轉寫法。",
        "mistake": "初學提醒與常見陷阱：\n切片運算即使索引超出長度也不會報錯（會自動截斷或回傳空字串），但使用單一索引 s[100] 存取超出範圍時則會引發致命的 IndexError！"
      }
    ]
  },
  {
    "category": "串列與容器",
    "items": [
      {
        "name": ".append() 串列尾端新增元素",
        "scenario": "生活情境：排隊隊伍，新來的客人守秩序地排在整條隊伍的最後一個位置。",
        "code": "nums = [1, 2, 3]\nnums.append(4)\nprint(nums)  # [1, 2, 3, 4]",
        "explain": "在串列最末端加入一個元素，時間複雜度為均攤 O(1)，是建構動態資料陣列最核心且最快速的方法。",
        "mistake": "初學提醒與常見陷阱：\n.append() 是就地修改 (In-place) 並回傳 None！千萬不要寫成 nums = nums.append(4)，這會讓 nums 變成 None 導致後續程式崩潰！"
      },
      {
        "name": ".pop() 彈出取出元素",
        "scenario": "生活情境：洗好的盤子疊成一疊，要使用時通常從最上面的那一個（最後放上去的）拿走。",
        "code": "stack = [10, 20, 30]\ntop = stack.pop()      # 預設彈出最後一個：30 (O(1))\nprint(\"取出:\", top, \"剩餘:\", stack)\nfirst = stack.pop(0)   # 彈出第 0 個：10 (O(n))\nprint(\"取出:\", first, \"剩餘:\", stack)",
        "explain": "pop(index=-1) 移除並回傳該位置的元素。pop() 尾端彈出是 O(1) 的堆疊 (Stack) 操作；pop(0) 開頭彈出因需要搬移後續所有元素，時間為 O(n)。",
        "mistake": "初學提醒與常見陷阱：\n對空串列呼叫 pop() 會引發 IndexError: pop from empty list！操作前務必確保串列非空（if stack:）。"
      },
      {
        "name": ".insert() 指定位置插入",
        "scenario": "生活情境：拿著號碼牌插隊到隊伍的第 2 個位置，後面的所有人都要配合往後退一步。",
        "code": "a = [\"A\", \"C\", \"D\"]\na.insert(1, \"B\")  # 在索引 1 插入 \"B\"\nprint(a)          # ['A', 'B', 'C', 'D']",
        "explain": "a.insert(index, obj) 將物件插入到串列的指定索引位置，原位置及其後的元素皆往後平移一位。",
        "mistake": "初學提醒與常見陷阱：\n插入非尾端位置的時間複雜度為 O(n)。若在大型迴圈中頻繁使用 a.insert(0, x)，會導致嚴重的 TLE，應改用 collections.deque。"
      },
      {
        "name": ".remove() 依值搜尋刪除",
        "scenario": "生活情境：在待辦清單中找到第一個標記為「買牛奶」的項目，用筆劃掉它。",
        "code": "fruits = [\"蘋果\", \"香蕉\", \"蘋果\", \"芭樂\"]\nfruits.remove(\"蘋果\")  # 只會刪除第一個找到的 \"蘋果\"\nprint(fruits)          # ['香蕉', '蘋果', '芭樂']",
        "explain": "a.remove(value) 搜尋並移除串列中「第一個」與 value 相等的元素，時間複雜度為 O(n)。",
        "mistake": "初學提醒與常見陷阱：\n若要刪除的值不在串列中，會引發 ValueError: list.remove(x): x not in list！呼叫前應先用 if value in a: 檢查，或改用集合。"
      },
      {
        "name": ".extend() 與串列串接 (+)",
        "scenario": "生活情境：兩個班級合班上課，將 B 班的所有同學名冊一次性追加到 A 班名冊後面。",
        "code": "a = [1, 2]\nb = [3, 4]\na.extend(b)         # 原地擴充 a\nprint(a)            # [1, 2, 3, 4]\n\nc = [5, 6] + [7, 8] # 運算子串接產生新串列\nprint(c)            # [5, 6, 7, 8]",
        "explain": "a.extend(iterable) 將另一個可疊代物件中的元素逐一解包並追加到 a 的末端。相較於 + 運算子，extend() 在原地修改，效能更佳且省記憶體。",
        "mistake": "初學提醒與常見陷阱：\n誤把 append 當 extend！a.append([3, 4]) 會把整個串列當成單一元素塞進去，變成 [1, 2, [3, 4]]。"
      },
      {
        "name": "串列淺拷貝與獨立複本 (a[:], copy())",
        "scenario": "生活情境：影印考卷！拿影印機印一張新考卷，在複本上塗改答案不會影響原本的正本考卷。",
        "code": "orig = [1, 2, 3]\n# 錯誤寫法：alias = orig (共用同一個記憶體)\nclone = orig[:]      # 正確淺拷貝，或 orig.copy()\nclone.append(99)\nprint(\"正本:\", orig)   # [1, 2, 3]\nprint(\"副本:\", clone)  # [1, 2, 3, 99]",
        "explain": "b = a 只是給同一個串列貼上第二個變數標籤，修改 b 就等同於修改 a！使用切片 a[:] 或 a.copy() 可以複製出一份獨立的一維串列。",
        "mistake": "初學提醒與常見陷阱：\n淺拷貝只會複製外層！如果串列內部還包有子串列（例如二維陣列），內層子串列依然會共用參照，這時必須使用 import copy; copy.deepcopy(a)。"
      },
      {
        "name": "串列推導式 (List Comprehension)",
        "scenario": "生活情境：自動化篩選輸送帶，把一箱蘋果中爛掉的挑除，完好的全部清洗乾淨打包。",
        "code": "nums = [1, 2, 3, 4, 5, 6]\n# 篩選偶數並計算平方\neven_squares = [x * x for x in nums if x % 2 == 0]\nprint(even_squares)  # [4, 16, 36]",
        "explain": "基本結構：[運算式 for 變數 in 疊代物件 if 條件]。以一行清晰且執行速度更快的語法，取代傳統先開空串列再寫 for 迴圈 append 的樣板程式碼。",
        "mistake": "初學提醒與常見陷阱：\n推導式不適合包含過多層巢狀或複雜副作用（如 print）；解題除錯若卡住，先拆解成標準的 for 迴圈印出變數。"
      },
      {
        "name": "二維陣列安全宣告法 ([[0]*C for _ in range(R)])",
        "scenario": "生活情境：在教室裡擺放課桌椅，每一列都要擺放真正獨立的一張張桌子，不能拿同一張桌子的鏡像當作其他排的桌子。",
        "code": "R, C = 3, 4\n# 正確宣告：每一列都是獨立的新串列\ngrid = [[0] * C for _ in range(R)]\ngrid[0][1] = 9\nprint(grid)\n# [[0, 9, 0, 0], [0, 0, 0, 0], [0, 0, 0, 0]]",
        "explain": "建立 R x C 的二維陣列時，必須使用推導式 [[0] * C for _ in range(R)]，確保外層串列包含的每一個內層串列都分配到獨立的記憶體位址。",
        "mistake": "初學提醒與常見陷阱：\nAPCS 初學者排名第一的致命陷阱：寫成 [[0] * C] * R！這會導致 R 列全部參照同一個內層串列！只要修改 grid[0][1] = 9，整張表格所有列的第 1 格都會跟著變成 9！"
      },
      {
        "name": "二維陣列走訪與四方位向量 (dr, dc)",
        "scenario": "生活情境：在迷宮中探索，站在一個格子，可以往「上、下、左、右」四個方向探測相鄰的房間。",
        "code": "grid = [\n    [1, 2, 3],\n    [4, 5, 6],\n    [7, 8, 9]\n]\nR, C = 3, 3\n# 四方位向量 (上、下、左、右)\ndr = [-1, 1, 0, 0]\ndc = [0, 0, -1, 1]\nr, c = 1, 1  # 中心點 5\nfor i in range(4):\n    nr, nc = r + dr[i], c + dc[i]\n    if 0 <= nr < R and 0 <= nc < C:\n        print(f\"鄰居座標 ({nr},{nc}) = {grid[nr][nc]}\")",
        "explain": "網格題 (BFS/DFS/模擬) 標準模板：用 dr 與 dc 陣列搭配迴圈探索相鄰節點，並在存取前嚴格檢查 0 <= nr < R and 0 <= nc < C 防範索引越界。",
        "mistake": "初學提醒與常見陷阱：\n陣列存取順序永遠是 grid[row][col]（第幾列、第幾行），初學者常和平面坐標系的 (x, y) 搞混寫反，導致行列顛倒引發 IndexError。"
      },
      {
        "name": "list.reverse() 與反轉串列",
        "scenario": "生活情境：將一副洗好的撲克牌直接上下顛倒整疊反過來放。",
        "code": "cards = [1, 2, 3, 4]\ncards.reverse()       # 原地反轉 (無回傳值)\nprint(\"原地反轉:\", cards) # [4, 3, 2, 1]\n\n# 或者使用切片產生新串列\nrev = cards[::-1]",
        "explain": "list.reverse() 就地反轉串列，時間複雜度為 O(n)，無回傳值 (回傳 None)；若想保留原串列並取得反轉後的新複本，可使用 a[::-1] 或 list(reversed(a))。",
        "mistake": "初學提醒與常見陷阱：\n不要寫 cards = cards.reverse()！因為 reverse() 回傳 None，這會把變數 cards 抹消變成 None。"
      }
    ]
  },
  {
    "category": "字典與集合",
    "items": [
      {
        "name": "字典建立與鍵值存取 (d[k] = v)",
        "scenario": "生活情境：查通訊錄，只要報上人名（Key），就能在眨眼間查到對應的電話號碼（Value）。",
        "code": "scores = {\"小明\": 90, \"小華\": 85}\nscores[\"小明\"] = 95       # 修改既有鍵的值\nscores[\"小安\"] = 78       # 新增鍵值對\nprint(scores[\"小明\"])     # 查詢: 95",
        "explain": "字典是基於雜湊表 (Hash Table) 實作的鍵值對容器，查詢、新增、修改的平均時間複雜度皆為極速的 O(1)。",
        "mistake": "初學提醒與常見陷阱：\n查詢不存在的 Key（如 scores['路人']）會直接噴出致命的 KeyError！若不確定 Key 是否存在，請用 d.get() 或先用 in 檢查。"
      },
      {
        "name": "dict.get() 安全鍵值取值與計數",
        "scenario": "生活情境：去圖書館借書，如果書架上有這本書就拿出來，如果沒有就拿一張預設的便條紙登記。",
        "code": "counts = {}\nwords = [\"apple\", \"banana\", \"apple\"]\nfor w in words:\n    # 若不存在預設給 0，然後 + 1\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)  # {'apple': 2, 'banana': 1}",
        "explain": "d.get(key, default=None) 查詢 key，若存在回傳其值，若不存在則回傳指定的 default 預設值，不會引發 KeyError。是 APCS 統計次數的黃金寫法。",
        "mistake": "初學提醒與常見陷阱：\n呼叫 d.get(key, 0) 不會將預設值自動寫入字典！它只是單純讀取回傳。若要記錄進字典，必須接賦值：counts[w] = counts.get(w, 0) + 1。"
      },
      {
        "name": "dict.keys(), values(), items() 走訪",
        "scenario": "生活情境：學期末結算班級成績，老師一次拿出「學生名冊」、「所有成績清單」、或「姓名+成績對照表」來核對。",
        "code": "grades = {\"Alice\": 90, \"Bob\": 75}\nfor name, score in grades.items():\n    print(f\"{name} 考了 {score} 分\")",
        "explain": ".keys() 取得所有鍵、.values() 取得所有值、.items() 取得所有的 (key, value) 元組。走訪時搭配解包 for k, v in d.items(): 最為直觀。",
        "mistake": "初學提醒與常見陷阱：\n走訪字典時「絕對不可同時修改字典大小」（例如在 for k in d: 內刪除鍵），這會引發 RuntimeError: dictionary changed size during iteration。應先轉為 list：for k in list(d.keys()):。"
      },
      {
        "name": "dict.pop() 刪除字典鍵值",
        "scenario": "生活情境：售票系統中某張保留票被買走了，將該座位從保留清單中移除並記錄買家資料。",
        "code": "d = {\"a\": 1, \"b\": 2, \"c\": 3}\nval = d.pop(\"b\")         # 移除 \"b\" 並回傳 2\nprint(val, d)             # 2, {'a': 1, 'c': 3}\nmissing = d.pop(\"z\", -1)  # 不存在時回傳預設值 -1\nprint(\"安全刪除:\", missing)",
        "explain": "d.pop(key[, default]) 移除指定的 key 並回傳對應值。若提供 default，當 key 不存在時回傳 default 而非拋出例外。",
        "mistake": "初學提醒與常見陷阱：\ndel d[key] 在 key 不存在時會拋出 KeyError；若不確定 key 是否存在，使用 d.pop(key, None) 更安全。"
      },
      {
        "name": "key in dict 常數時間存在性檢查",
        "scenario": "生活情境：門禁系統刷卡，刷卡機一秒比對卡號是否在已註冊白名單中。",
        "code": "user_db = {\"admin\": True, \"andy\": True}\nuser = \"guest\"\nif user in user_db:\n    print(\"歡迎登入\")\nelse:\n    print(\"查無此使用者\")",
        "explain": "在字典中檢查 key in d 的時間複雜度是 O(1)，因為內部是雜湊查找！遠比在串列中使用 x in list 的 O(n) 快上千百倍。",
        "mistake": "初學提醒與常見陷阱：\nin d 預設檢查的是「鍵 (Keys)」而非「值 (Values)」！若要檢查值是否存在，需寫 val in d.values()，但請注意檢查 values 是 O(n)。"
      },
      {
        "name": "set() 集合建立與極速去重",
        "scenario": "生活情境：摸彩箱裡抽出的號碼球可能有重複投遞，將所有彩球倒入神奇籃子，重複的球會自動融合，只留下不重複的號碼。",
        "code": "raw_ids = [101, 102, 101, 103, 102]\nunique_ids = list(set(raw_ids))\nprint(\"去重後:\", unique_ids)  # [101, 102, 103]\n\n# 宣告空集合\nempty_set = set()",
        "explain": "集合 (set) 是無序且元素不重複的雜湊容器。元素必須是可雜湊 (hashable) 的不可變物件。集合的存在性檢查 x in s 耗時為 O(1)。",
        "mistake": "初學提醒與常見陷阱：\n1. 建立空集合不能寫 {}！{} 代表空字典！空集合必須寫 set()。\n2. 集合是「無序」的，轉回 list 後原本的先後順序可能會改變；若需維持原順序去重，可搭配 dict.fromkeys(raw_ids)。"
      },
      {
        "name": "set.add() 與 set.discard() / remove()",
        "scenario": "生活情境：訪客登記本，有人進門就登記名額（add），有人離開就劃掉名字（discard）。",
        "code": "visited = set()\nvisited.add((0, 0))        # 記錄座標\nvisited.add((0, 1))\nvisited.discard((99, 99)) # 刪除不存在的元素不會報錯！\n# visited.remove((99, 99)) # 這行會噴 KeyError",
        "explain": "s.add(x) 加入元素；s.discard(x) 安全移除元素（若不存在靜默忽略）；s.remove(x) 移除元素（若不存在會拋出 KeyError）。",
        "mistake": "初學提醒與常見陷阱：\n集合內部的元素必須是不可變的 (hashable)！因此串列不能放進集合（s.add([1, 2]) 會噴 TypeError），但元組 (tuple) 可以：s.add((1, 2))。"
      },
      {
        "name": "集合運算 (交集 &, 聯集 |, 差集 -, 對稱差 ^)",
        "scenario": "生活情境：兩份活動出席名單，找出「同時參加兩場活動的人（交集）」或「只參加了第一場的人（差集）」。",
        "code": "A = {1, 2, 3, 4}\nB = {3, 4, 5, 6}\nprint(\"交集 (共同):\", A & B)   # {3, 4}\nprint(\"聯集 (全部):\", A | B)   # {1, 2, 3, 4, 5, 6}\nprint(\"差集 (A獨有):\", A - B)  # {1, 2}\nprint(\"對稱差 (互斥):\", A ^ B) # {1, 2, 5, 6}",
        "explain": "集合原生支援數學文氏圖運算：& (交集), | (聯集), - (差集), ^ (對稱差，即聯集減去交集)。",
        "mistake": "初學提醒與常見陷阱：\n差集是有方向性的，A - B 與 B - A 結果完全不同！另外運算子要求兩側均為集合；若右側是串列，需使用方法如 A.intersection(list_b)。"
      }
    ]
  },
  {
    "category": "常用內建函式",
    "items": [
      {
        "name": "len() 容器長度測量",
        "scenario": "生活情境：拿皮尺量長度！一瞬間得知隊伍排了幾個人、字串有幾個字元、字典收錄了幾筆資料。",
        "code": "print(len(\"APCS 2026\"))      # 9 (包含空格)\nprint(len([10, 20, 30]))      # 3\nprint(len({\"a\": 1, \"b\": 2}))   # 2",
        "explain": "len(x) 回傳字串、串列、字典、集合等容器中的元素個數。Python 容器物件底層直接維護了長度屬性，因此呼叫 len() 耗時為 O(1)。",
        "mistake": "初學提醒與常見陷阱：\n整數等數值型別沒有長度！len(12345) 會引發 TypeError: object of type 'int' has no len()。計算數字位數需先轉字串：len(str(12345))。"
      },
      {
        "name": "sum(), max(), min() 數值聚合",
        "scenario": "生活情境：期末算總成績，快速抓出全班最高分、最低分以及全體總分。",
        "code": "scores = [85, 92, 78, 96, 60]\nprint(\"最高分:\", max(scores))  # 96\nprint(\"最低分:\", min(scores))  # 60\nprint(\"總分:\", sum(scores))     # 411\n\n# key 參數應用：找出字串中最長的單字\nwords = [\"cat\", \"elephant\", \"dog\"]\nprint(\"最長單字:\", max(words, key=len)) # \"elephant\"",
        "explain": "計算容器中數值的總和、最大值與最小值。max() 與 min() 支援 key= 參數，可傳入函式（如 key=abs 或 key=len）自訂比較標準。",
        "mistake": "初學提醒與常見陷阱：\n對「空容器」呼叫 max([]) 或 min([]) 會拋出 ValueError: max() arg is an empty sequence！若容器可能為空，可設定預設值：max([], default=0)。"
      },
      {
        "name": "abs() 與 round() 數值處理",
        "scenario": "生活情境：計算兩座城市之間的直線距離差（忽略正負方向），或把計程車資換算到小數點後整數。",
        "code": "diff = abs(15 - 28)           # 13 (絕對值永遠非負)\npi_approx = round(3.14159, 2)       # 3.14\nprint(diff, pi_approx)",
        "explain": "abs(x) 回傳數值的絕對值；round(x, n) 將數值四捨五入到小數點後第 n 位（若 n 省略則四捨五入為整數）。",
        "mistake": "初學提醒與常見陷阱：\nPython 的 round() 採用的是「銀行家捨入法 (Round half to even)」！當剛好在 0.5 時會捨入到「最接近的偶數」：round(2.5) == 2，而 round(3.5) == 4！若 APCS 題目要求傳統四捨五入，應自行寫 int(x + 0.5)。"
      },
      {
        "name": "ord() 與 chr() 字元與 ASCII 碼轉換 (APCS 必考)",
        "scenario": "生活情境：摩斯密碼或凱薩密碼加密！字母轉換成數字代碼傳送，解碼端再將數字代碼轉回字母。",
        "code": "ch = \"A\"\ncode = ord(ch)         # 65\norig = chr(code)        # \"A\"\nprint(f\"{ch} -> {code} -> {orig}\")\n\n# 字母轉 0~25 索引 (APCS 經典題型)\nletter = \"c\"\nidx = ord(letter) - ord(\"a\")  # 2\nshifted = chr(ord(\"a\") + (idx + 1) % 26)  # \"d\"",
        "explain": "ord(c) 將單一字元轉成其 ASCII / Unicode 整數編碼；chr(n) 則是將整數編碼轉回對應字元。字母位移加密、統計字母頻率 count[ord(c) - ord('A')] 必考！",
        "mistake": "初學提醒與常見陷阱：\nord() 的參數只能是「長度剛好為 1 的字串」！傳入長度為 2 以上的字串（如 ord('AB')）會引發 TypeError: ord() expected a character, but string of length 2 found。"
      },
      {
        "name": "enumerate() 同時取得索引與元素值",
        "scenario": "生活情境：排隊叫號！叫號機一邊報出「號碼牌（索引 1, 2, 3...）」，一邊喊出「客人姓名」。",
        "code": "runners = [\"小安\", \"小美\", \"小明\"]\n# start=1 可指定索引從 1 開始起算\nfor rank, name in enumerate(runners, start=1):\n    print(f\"第 {rank} 名: {name}\")",
        "explain": "enumerate(iterable, start=0) 在走訪容器的同時，一併產生 (index, item) 元組，省去手動維護計數變數 i += 1 的繁瑣步驟。",
        "mistake": "初學提醒與常見陷阱：\n解包的順序是 (索引, 元素)！初學者容易寫反成 for name, idx in enumerate(...)，導致變數角色錯亂。"
      },
      {
        "name": "zip() 多容器平行打包配對",
        "scenario": "生活情境：舞會配對！男賓排一列、女賓排一列，音樂響起時兩人一組牽起手開始跳舞。",
        "code": "names = [\"Alice\", \"Bob\", \"Charlie\"]\nscores = [95, 88, 72]\nfor name, score in zip(names, scores):\n    print(f\"{name}: {score} 分\")\n\n# 快速組裝為字典\ngrades = dict(zip(names, scores))",
        "explain": "zip(seq1, seq2, ...) 將多個可疊代物件對應位置的元素打包成元組。如果長度不一致，預設會在最短的序列結束時停止。",
        "mistake": "初學提醒與常見陷阱：\n當兩序列長度不同時，多餘的元素會被靜默截斷捨棄！若需要保留所有元素，應使用 itertools.zip_longest。"
      },
      {
        "name": "all() 與 any() 序列布林邏輯彙總",
        "scenario": "生活情境：檢查全班健康申報表，「是否每個人都體溫正常（all）」；或者「是否有任何一人發燒（any）」。",
        "code": "scores = [75, 80, 62, 90]\nall_passed = all(s >= 60 for s in scores) # 全員及格？True\nhas_failed = any(s < 60 for s in scores)  # 有人不及格？False\nprint(\"全員及格:\", all_passed, \"有人不及格:\", has_failed)",
        "explain": "all(iterable) 當所有元素均為真時回傳 True（全真為真）；any(iterable) 只要有任一元素為真就回傳 True（一真即真）。具備短路求值特性。",
        "mistake": "初學提醒與常見陷阱：\n對空序列的邊界行為：all([]) 回傳 True（空真 Vacuous truth），any([]) 回傳 False。初學者常因此產生困惑。"
      },
      {
        "name": "sorted() vs list.sort() 排序比較",
        "scenario": "生活情境：圖書館整理書本，list.sort() 是直接在原有書架上把書本重新排列；sorted() 則是拿一本新的筆記本把書名照字母排好抄錄下來。",
        "code": "a = [5, 2, 8, 1]\n# 1. 原地排序 (修改原物件，回傳 None)\na.sort()\nprint(\"a.sort():\", a)  # [1, 2, 5, 8]\n\n# 2. 產生新串列 (原物件不變)\nb = [5, 2, 8, 1]\nc = sorted(b, reverse=True)\nprint(\"原 b:\", b, \"新 c:\", c) # b 不變，c 為 [8, 5, 2, 1]",
        "explain": "list.sort() 僅限串列使用，原地排序，記憶體效率最高；sorted(iterable) 可用於任何可疊代物件，回傳全新的已排序串列。底層皆採用超高效的 Timsort 演算法 (O(n log n))。",
        "mistake": "初學提醒與常見陷阱：\n絕對不要寫 a = a.sort()！因為 a.sort() 回傳 None，這樣會把原本的資料徹底清空抹消成 None！"
      }
    ]
  },
  {
    "category": "自訂函式與 Lambda",
    "items": [
      {
        "name": "def 定義函式與 return",
        "scenario": "生活情境：工廠裡的自動研磨機，把原料放進去（參數），機器運轉後吐出成品（return）。",
        "code": "def is_prime(n):\n    if n <= 1:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\n\nprint(\"7 是質數嗎?\", is_prime(7))  # True",
        "explain": "def 函式名稱(參數): 定義函式，透過 return 回傳計算結果並立即結束函式。函式能使程式模組化、邏輯清晰且易於重複呼叫。",
        "mistake": "初學提醒與常見陷阱：\n在函式內部寫了 print() 卻忘記寫 return！這樣呼叫者接收到的回傳值永遠是 None，後續進行數值計算時會噴 TypeError。"
      },
      {
        "name": "函式預設參數 (Default Parameters)",
        "scenario": "生活情境：飲料店點餐，如果客人沒有特別指定甜度冰塊，店員就依照預設的「半糖去冰」來調製。",
        "code": "def greet(name, greeting=\"你好\"):\n    return f\"{greeting}, {name}!\"\n\nprint(greet(\"小明\"))           # 你好, 小明!\nprint(greet(\"Amy\", \"Hello\"))    # Hello, Amy!",
        "explain": "定義函式時可賦予參數預設值。呼叫時若未提供該參數，會自動採用預設值；若有提供則以傳入值為準。",
        "mistake": "初學提醒與常見陷阱：\n預設參數必須放在所有無預設值參數的後面！例如 def f(a=1, b): 會直接引發 SyntaxError: non-default argument follows default argument。"
      },
      {
        "name": "lambda 匿名函式與多鍵排序",
        "scenario": "生活情境：排隊體檢，醫院規定先比「年齡小（升冪）」，年齡一樣大時再比「身高高（降冪）」。",
        "code": "students = [\n    (\"小安\", 16, 170),\n    (\"小美\", 17, 165),\n    (\"小華\", 16, 175)\n]\n# 排序規則：年齡小先 (s[1])，年齡相同時身高高先 (-s[2])\nstudents.sort(key=lambda s: (s[1], -s[2]))\nprint(students)",
        "explain": "lambda 參數: 運算式 建立單行輕量匿名函式。在 APCS 中常與 sort(key=...) 搭配，利用元組 (條件一, 條件二) 實作多鍵自訂排序。",
        "mistake": "初學提醒與常見陷阱：\nlambda 本體只能是一個運算式，不能包含多行陳述式（例如不能有 while 或一般 if 分支，但可以使用三元運算子 A if cond else B）。"
      },
      {
        "name": "全域變數與 global 關鍵字",
        "scenario": "生活情境：班級公費撲滿（全域變數），任何同學想往撲滿拿錢或存錢時，必須向大家高聲報備（宣告 global）。",
        "code": "counter = 0\ndef click():\n    global counter  # 明確宣告要修改全域變數\n    counter += 1\n\nclick()\nclick()\nprint(\"點擊總次數:\", counter)  # 2",
        "explain": "函式內部若僅讀取全域變數，不需要宣告；但若要對全域變數進行重新賦值（如 counter += 1），必須先以 global counter 宣告，否則 Python 會將其視為尚未初始化的區域變數。",
        "mistake": "初學提醒與常見陷阱：\n未寫 global 卻在函式內執行 counter += 1，會噴出經典的 UnboundLocalError: local variable 'counter' referenced before assignment。"
      },
      {
        "name": "遞迴函式設計與終止條件 (Base Case)",
        "scenario": "生活情境：俄羅斯娃娃，一層一層打開，直到看到最小隻實心的娃娃（Base Case）為止，再一層一層裝回去。",
        "code": "def gcd(a, b):\n    if b == 0:          # 終止條件 (Base Case)\n        return a\n    return gcd(b, a % b)  # 縮小問題規模呼叫自己\n\nprint(\"最大公因數:\", gcd(48, 18))  # 6",
        "explain": "遞迴三大原則：1. 明確的終止條件 (Base Case)；2. 每次呼叫朝終止條件縮小規模；3. 正確組合子問題解答。樹走訪、分治、DFS 必備核心思維。",
        "mistake": "初學提醒與常見陷阱：\n漏寫終止條件或終止條件無法收斂，會引發無止盡自我呼叫，最終噴出 RecursionError: maximum recursion depth exceeded。"
      }
    ]
  },
  {
    "category": "常用演算法與標準模組",
    "items": [
      {
        "name": "math.gcd() 與 math.lcm() 最大公因數與公倍數",
        "scenario": "生活情境：排班問題，A 同學每 4 天值班一次，B 同學每 6 天值班一次，算他們幾天後會同時值班（最小公倍數）。",
        "code": "import math\ng = math.gcd(24, 36)   # 12\nl = math.lcm(4, 6)     # 12 (Python 3.9+ 內建)\nprint(f\"GCD: {g}, LCM: {l}\")",
        "explain": "APCS 數學題必備！math.gcd(*integers) 計算最大公因數；math.lcm(*integers) 計算最小公倍數。底層經 C 語言高度優化，效能極佳。",
        "mistake": "初學提醒與常見陷阱：\n若在較舊環境（Python 3.8 以前）沒有 math.lcm()，可用公式換算：abs(a * b) // math.gcd(a, b)。"
      },
      {
        "name": "math.floor(), ceil(), isqrt() 數值取整",
        "scenario": "生活情境：載客計程車，滿 4 人發車，有 13 個人時需要出動多少輛車（向上取整 4 輛）。",
        "code": "import math\nprint(math.floor(3.8))  # 3 (無條件捨去，向下取整)\nprint(math.ceil(3.2))   # 4 (無條件進位，向上取整)\nprint(math.isqrt(20))   # 4 (整數開根號向下取整)",
        "explain": "math.floor(x) 回傳不大於 x 的最大整數；math.ceil(x) 回傳不小於 x 的最小整數；math.isqrt(n) 精確計算非負整數平方根向下取整。",
        "mistake": "初學提醒與常見陷阱：\n計算整數向上取整時，除法技巧 (a + b - 1) // b 往往比轉 float 呼叫 math.ceil() 更快且能避開大數浮點數精度損失。"
      },
      {
        "name": "math.inf 與浮點極大值 (float('inf'))",
        "scenario": "生活情境：尋找拍賣會上的最低出價，一開始先將紀錄中的「目前最低價」設為無限大。",
        "code": "import math\nmin_cost = math.inf  # 或 float(\"inf\")\nfor cost in [100, 45, 88]:\n    if cost < min_cost:\n        min_cost = cost\nprint(\"最低花費:\", min_cost)  # 45",
        "explain": "在最短路徑 (Dijkstra) 或找極小值演算法中，初始值應設為無限大。任何有限數值皆小於 math.inf。",
        "mistake": "初學提醒與常見陷阱：\n切忌隨意寫 min_val = 999999 當作無限大！當測資範圍達到 10^9 時會直接引發邏輯錯誤！請一律使用 math.inf 或 float('inf')。"
      },
      {
        "name": "collections.deque 雙向佇列 (BFS 廣度優先必備)",
        "scenario": "生活情境：遊樂園雙向通道閘門，既可以從前門進出，也可以從後門進出，且完全不會推擠卡關。",
        "code": "from collections import deque\nq = deque()\nq.append(1)         # 尾端推入\nq.append(2)\nfront = q.popleft() # 開頭彈出 O(1)\nprint(\"佇列取出:\", front, \"剩餘:\", list(q))",
        "explain": "普通串列 list.pop(0) 時間複雜度是 O(n)，在 BFS（廣度優先搜尋）處理大量節點時會直接 TLE！collections.deque 的 append 與 popleft 皆為真 O(1)。",
        "mistake": "初學提醒與常見陷阱：\ndeque 彈出左側必須呼叫專用方法 q.popleft()！若寫成 q.pop(0) 會噴 TypeError: deque.pop() takes no arguments。"
      },
      {
        "name": "collections.Counter 元素頻率計數器",
        "scenario": "生活情境：開票所計票箱，把票全部倒進去，機器直接吐出「每位候選人各自得幾票」，還能一鍵列出得票最高的前三名。",
        "code": "from collections import Counter\nvotes = [\"A\", \"B\", \"A\", \"C\", \"A\", \"B\"]\ncounts = Counter(votes)\nprint(counts)               # Counter({'A': 3, 'B': 2, 'C': 1})\nprint(counts.most_common(1)) # [('A', 3)] (得票最高者)",
        "explain": "Counter 是 dict 的子類別，專為頻率統計設計。存取不存在的 key 不會引發 KeyError 而是回傳 0。.most_common(k) 能迅速取得出現頻率最高的前 k 個項目。",
        "mistake": "初學提醒與常見陷阱：\nCounter 算出的統計結果預設無特定順序；若需要排序輸出，需額外搭配 sorted() 或 .most_common()。"
      },
      {
        "name": "collections.defaultdict 自動預設值字典",
        "scenario": "生活情境：圖書館為每位會員建立借書籃，第一次來借書的人，系統自動為他生出一個空的借書籃，不必手動登記申請。",
        "code": "from collections import defaultdict\n# 鄰接表建圖必備 (預設值為 list)\ngraph = defaultdict(list)\ngraph[\"A\"].append(\"B\")\ngraph[\"A\"].append(\"C\")\nprint(graph[\"A\"])  # ['B', 'C']\nprint(graph[\"Z\"])  # [] (自動生成空串列)",
        "explain": "defaultdict(factory) 在存取不存在的 key 時，會自動呼叫工廠函式（如 list、int、set）生成預設值，大幅精簡圖論鄰接表與計數程式碼。",
        "mistake": "初學提醒與常見陷阱：\n只要「讀取」不存在的 key（如 print(graph['Z'])），該 key 就會被真正建立並插入字典中，可能會在無意間增加字典大小。"
      },
      {
        "name": "heapq 最小堆積 (優先佇列 Priority Queue)",
        "scenario": "生活情境：急診室分診系統！不是先來先看，而是隨時由病情最危急（數值最小/最優先）的病患優先進診間。",
        "code": "import heapq\nh = []\nheapq.heappush(h, 30)\nheapq.heappush(h, 10)\nheapq.heappush(h, 20)\nprint(\"最小值:\", heapq.heappop(h)) # 10 (O(log n))\nprint(\"下一個最小值:\", heapq.heappop(h)) # 20",
        "explain": "heapq 模組實作了二元最小堆積 (Min-Heap)。heappush 與 heappop 均在 O(log n) 時間內完成。Dijkstra 最短路徑與貪心演算法的必備神器。",
        "mistake": "初學提醒與常見陷阱：\nPython 的 heapq 只有「最小堆積」！若要實作「最大堆積」，需將數值加上負號推入（heapq.heappush(h, -val)），取出時再加負號還原。"
      },
      {
        "name": "sys.setrecursionlimit 調整遞迴深度上限",
        "scenario": "生活情境：登山探險隊預備繩索長度，原本的繩索只能下探 1000 公尺，遇到深淵時必須向總部申請更長的安全繩。",
        "code": "import sys\n# 將預設的 1000 層調高到 200,000 層\nsys.setrecursionlimit(200000)\n\ndef deep_call(n):\n    if n == 0: return 0\n    return deep_call(n - 1)\n\nprint(\"安全調用深層遞迴\")",
        "explain": "Python 預設的遞迴深度限制約為 1000 層。在 APCS 的 DFS 或樹狀 DP 題目中，若測資為一條鏈（如 N = 10^5），會直接噴 RecursionError，在程式頂端加入此設定即可解決。",
        "mistake": "初學提醒與常見陷阱：\n調高上限無法解決「無終止條件」的死遞迴！死遞迴只會消耗盡系統呼叫堆疊，造成作業系統崩潰 (Stack Overflow)。"
      }
    ]
  },
  {
    "category": "例外處理與除錯技巧",
    "items": [
      {
        "name": "try / except 捕捉例外與容錯",
        "scenario": "生活情境：汽車安全氣囊！遇到突發撞擊（錯誤發生）時，安全氣囊瞬間彈出保護乘客，讓車輛安全停靠路邊而不是直接翻覆。",
        "code": "raw = \"not_a_number\"\ntry:\n    val = int(raw)\n    print(\"成功轉換:\", val)\nexcept ValueError as e:\n    print(f\"轉換失敗，輸入無效: {e}\")",
        "explain": "try 區塊放置可能出錯的程式碼，若發生例外則由對應的 except 區塊接手處理，防止程式非預期中斷崩潰。",
        "mistake": "初學提醒與常見陷阱：\n千萬不要盲目寫空 except:（裸露 except）！這會連使用者中斷信號 (Ctrl+C) 或系統退出信號都被吃掉，讓程式難以除錯與中斷。"
      },
      {
        "name": "assert 斷言檢查與前置驗證",
        "scenario": "生活情境：安全檢查員在飛機起飛前做確認清單（Checklist），一旦發現油量低於標準，立刻強制叫停起飛程序。",
        "code": "def calc_average(scores):\n    assert len(scores) > 0, \"成績串列不能為空！\"\n    return sum(scores) / len(scores)\n\nprint(calc_average([80, 90]))\n# calc_average([]) 會觸發 AssertionError: 成績串列不能為空！",
        "explain": "assert 條件, 錯誤訊息 用於自我檢查程式的先決條件。當條件為 False 時拋出 AssertionError，方便在開發與解題過程中提早捕捉邏輯漏洞。",
        "mistake": "初學提醒與常見陷阱：\nassert 是用來抓內部程式 Bug，非用來防禦外部不信任輸入。當 Python 使用 -O (最佳化) 參數執行時，所有 assert 會被直接忽略跳過。"
      },
      {
        "name": "print 快速除錯技巧 (Trace Debugging)",
        "scenario": "生活情境：童話裡的麵包屑軌跡！在迷宮走道中撒下發光麵包屑，回頭就能清楚看清自己走過的路線與背包剩餘物資。",
        "code": "nums = [1, 2, 3]\ntotal = 0\nfor i, x in enumerate(nums):\n    total += x\n    # 印出目前迴圈變數狀態\n    # print(f\"DEBUG -> i={i}, x={x}, total={total}\")\nprint(total)",
        "explain": "最親民也最實用的除錯方式！在迴圈或關鍵條件前後印出變數名稱與數值。解題卡住時，印出中間狀態往往能在 30 秒內揪出邏輯錯誤。",
        "mistake": "初學提醒與常見陷阱：\nAPCS 送出程式碼給 ZeroJudge 或測資系統前，「務必將所有 DEBUG 的 print 註解或刪除」！否則測資比對會全部被判為解答錯誤 (WA)！"
      }
    ]
  }
];
