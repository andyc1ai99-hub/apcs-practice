(() => {
  const previousCurriculum = window.APCS_CURRICULUM;
  const L = (title, what, code, walk, mistakes, practice) => ({ title, what, code, walk, mistakes, practice });
  const C = (title, goal, lessons) => ({ title, goal, lessons });

  window.APCS_CURRICULUM = [
    { name: '初級', color: '#10B981', subtitle: '從完全沒有程式經驗開始', chapters: [
      C('第 0 章｜先認識程式與 Python', '了解程式、指令、資料與執行順序，建立後面所有學習的共同語言。', [
        L('A｜程式是什麼？', '程式是一份寫給電腦的清楚步驟表。電腦不會猜意思，只會由上到下照指令做；我們要明確告訴它資料從哪裡來、要怎麼處理、結果要顯示在哪裡。', 'print("第一步：取得資料")\nprint("第二步：處理資料")\nprint("第三步：顯示結果")', '1. Python 先執行第一個 print。\n2. 再執行第二個 print。\n3. 最後執行第三個 print。\n這種由上到下的流程叫做「循序」。', '以為電腦看得懂省略的步驟；把中文說明當成 Python 指令；一次寫太多而不逐步測試。', '把「泡一杯飲料」拆成五個可以照做的步驟，先不用寫 Python。'),
        L('B｜什麼是資料？', '資料就是程式要保存、計算、比較或輸出的內容。例如 16 是年齡資料，小安是姓名資料，是否及格是判斷資料。資料有不同種類，Python 稱它們為型別。', 'age = 16\nname = "小安"\npassed = True\nprint(age, name, passed)', 'age 保存數字 16。\nname 保存文字「小安」。\npassed 保存是非答案 True。\nprint 可以一次把多個資料顯示出來。', '以為所有資料都是數字；把 True 寫成 "True"；使用變數前沒有先放資料。', '寫出自己的姓名、年齡、身高、是否喜歡程式，並猜測各自的型別。'),
        L('C｜執行、錯誤與除錯', '程式錯誤不是失敗，而是 Python 告訴我們哪裡不符合規則。先讀最後一行錯誤訊息，再回到對應行檢查拼字、引號、括號與縮排。', 'print("Hello")\n# 把下一行的引號故意刪掉，觀察錯誤\n# print("Hello)', '先執行正確版本。\n再製造一個小錯誤。\n比較錯誤訊息指出的行數與原因。\n修正後重新執行。', '看到英文錯誤就全部忽略；一次改很多地方；沒有重跑確認。', '故意做出 NameError、SyntaxError 各一個，再修好它。')
      ]),
      C('第 1 章｜輸出 print：讓電腦把結果說出來', '知道輸出是什麼、print 怎麼寫，以及文字和變數如何一起輸出。', [
        L('A｜什麼叫輸出？', '輸出就是把程式算出的結果顯示給人看。Python 最基本的輸出工具是 print()；括號裡放想顯示的文字、數字或變數。', 'print("你好")\nprint(3 + 4)\nscore = 95\nprint(score)', '第一行輸出文字。\n第二行先算 3+4，再輸出 7。\n第三、四行先把 95 放入 score，再輸出 score 裡的值。', '忘記括號；文字沒有加引號；以為 print("3+4") 會算出 7。', '輸出你的姓名、兩數相加結果與一句鼓勵自己的話。'),
        L('B｜一次輸出多個資料', 'print 可以用逗號放多個資料，Python 預設會在資料中間放一個空格。這很適合輸出姓名與分數等結果。', 'name = "小安"\nscore = 87\nprint(name, "的分數是", score)\nprint("A", "B", sep="-")', '第一個 print 依序輸出 name、文字、score。\n第二個 print 使用 sep="-"，把預設空格換成連字號。', '把變數名稱加引號，結果只會印出 name；逗號漏掉；把 sep 寫在一般資料前面。', '輸出「我的班級是 X，我的座號是 Y」，再改用 sep 自訂分隔符號。'),
        L('C｜換行與不換行', '每次 print 預設結尾是換行。若希望下一次輸出接在同一行，可用 end 參數改變結尾。', 'print("第一段", end=" ")\nprint("第二段")\nfor i in range(3):\n    print(i, end=",")', '第一個 print 結尾改成空格，所以第二段接在同一行。\n迴圈中的 print 每次不換行，會得到 0,1,2,。', '以為 end 是要輸出的主資料；漏掉字串引號；最後多一個逗號卻沒有先想格式。', '輸出 1 到 10，每個數字用空格隔開。')
      ]),
      C('第 2 章｜輸入 input：把資料帶進程式', '清楚理解輸入、input() 的回傳值，以及為什麼數字需要轉型。', [
        L('A｜什麼叫輸入？', '輸入是使用者或題目提供給程式的資料。在 APCS 題目中，資料通常從標準輸入進來；Python 用 input() 讀取一整行。', 'name = input()\nprint("你好，" + name)', '程式停在 input 等待輸入。\n若輸入小美，name 會保存文字 "小美"。\n最後輸出「你好，小美」。', '以為 input 自動讀數字；忘記程式會暫停等輸入；讀兩行資料卻只寫一個 input。', '讀入學校名稱，輸出「我就讀：學校名稱」。'),
        L('B｜input 讀到的是字串', '無論輸入 8、3.14 或 hello，input() 一開始得到的都是字串 str。字串 "8" 可以顯示，但不能直接拿來做數學加法。', 'a = input()\nb = input()\nprint(a + b)\n# 輸入 8 和 5，結果是 85', '第一個 input 得到 "8"。\n第二個 input 得到 "5"。\n字串加法是接在一起，因此得到 "85"。', '以為畫面看起來像數字就一定是數字；沒有測試輸入 8、5 的結果；用 type 檢查卻看不懂。', '輸入兩個數字，先故意不轉型觀察結果，再改成正確版本。'),
        L('C｜int、float 與 split', '要計算整數用 int(input())；要處理小數用 float(input())。若一行有多個以空白分隔的數字，先用 split 切開，再用 map(int, ...) 逐個轉型。', 'a = int(input())\nb = int(input())\nprint(a + b)\n\nx, y = map(int, input().split())\nprint(x * y)', 'int("8") 轉成整數 8。\nsplit 把 "3 4" 切成 ["3", "4"]。\nmap(int, ...) 轉成兩個整數後交給 x、y。', '寫成 int(input().split())；輸入小數卻使用 int；一行資料數量和變數數量不相同。', '讀入一行三個整數，輸出總和、最大值與最小值。')
      ]),
      C('第 3 章｜資料型別：資料到底有幾種？', '完整區分 int、float、str、bool，知道每種資料可做什麼、不可做什麼。', [
        L('A｜整數 int', '整數是沒有小數部分的數：-3、0、16、2026 都是 int。它適合人數、分數、次數、索引與位置等「一個一個數」的資料。', 'students = 35\ntemperature = -2\nprint(type(students))\nprint(students + 5)', 'type(students) 會顯示 int。\n整數可做加、減、乘、整除與取餘數。\n35+5 的結果仍是整數 40。', '把 "35" 當成 int；以為負數不是整數；用 int 表示需要小數的身高。', '分別用 int 保存班級人數、剩餘座位與遊戲關卡。'),
        L('B｜浮點數 float', '浮點數是帶小數的數，例如 3.14、170.5、-0.25。它適合平均分數、距離、重量與金額等可能有小數的資料。', 'height_cm = 170.5\nweight = 60.2\nbmi = weight / (height_cm / 100) ** 2\nprint(bmi)', '/ 是一般除法，常得到 float。浮點數可能出現極小誤差，例如 0.1+0.2 不一定剛好顯示 0.3。', '把 3.14 寫成 "3.14"；要比較小數卻直接用 ==；不知道 / 和 // 的不同。', '讀入半徑，計算圓面積，輸出到小數點後兩位。'),
        L('C｜字串 str', '字串是一連串文字，必須放在單引號或雙引號中。字串可以接合、切片與逐字讀取；放進引號的數字不再是可直接計算的數字。', 'name = "Amy"\nnumber_text = "12"\nprint(name + " 同學")\nprint(number_text + "3")\nprint(int(number_text) + 3)', '前兩個字串相加是文字接合。\n"12"+"3" 得到 "123"。\n轉成 int 後，12+3 才得到 15。', '引號不成對；文字和整數直接相加；以為字串可以直接修改某一個字。', '輸入姓名與年齡，輸出完整自我介紹。'),
        L('D｜布林值 bool', '布林值只有 True 和 False，代表「是」或「不是」。比較式會產生 bool；if 就是依照 bool 決定是否做事。', 'score = 75\npassed = score >= 60\nprint(passed)\nprint(type(passed))', '先計算 score>=60，答案是 True。\n再把 True 放到 passed。\n之後可以用 if passed: 做判斷。', '寫成 true 或 false；把 True 寫成 "True"；混淆 = 與 ==。', '建立 is_even、is_adult、is_empty 三個布林變數。'),
        L('E｜型別轉換與差異總整理', 'int、float、str、bool 可以互相轉換，但轉換要合理。資料型別決定你能做的操作；先問「我要保存什麼、之後要怎麼用？」。', 'text = "25"\nnumber = int(text)\nprice = float("19.5")\nyear = str(2026)\nprint(number + 5, price, year + " 年")', 'int("25") 成功。\nfloat("19.5") 成功。\nstr(2026) 把數字變成可接合的文字。\nint("hello") 會失敗，因為 hello 不是數字。', 'bool("False") 其實是 True，因為非空字串都是真值；int("3.2") 會錯誤；轉型後忘記存回變數。', '做一張自己的型別表：資料、型別、可做的運算、是否需要轉型。')
      ]),
      C('第 4 章｜運算、比較與條件判斷', '學會計算、比較，並用 if / elif / else 讓程式做選擇。', [
        L('A｜算術運算：+ - * / // % **', '加減乘除和數學相似；/ 是一般除法，// 是整除，% 是餘數，** 是次方。餘數特別常用於奇偶、週期與分組。', 'n = 17\nprint(n / 5)\nprint(n // 5)\nprint(n % 5)\nprint(2 ** 3)', '17/5 是 3.4。\n17//5 是商 3。\n17%5 是餘數 2。\n2**3 是 2×2×2，結果 8。', '把 / 當成整除；忘記 % 是餘數；除以 0；不使用括號讓運算順序難以閱讀。', '輸入總物品數，輸出可以裝滿幾盒與剩下幾個。'),
        L('B｜比較：問一個是非問題', '比較運算子用來問問題：== 是否相等、!= 是否不同、< 是否小於、<= 是否小於或等於、> 是否大於、>= 是否大於或等於。答案一定是 True 或 False。', 'x = 75\nprint(x == 75)\nprint(x != 60)\nprint(x >= 60)', 'x==75 問「x 等於 75 嗎？」答案 True。\nx!=60 問「x 不等於 60 嗎？」答案 True。\nx>=60 問「x 至少 60 嗎？」答案 True。', '把 == 寫成 =；將多個條件連成數學式卻不懂 Python 規則；比較字串時忽略大小寫。', '輸入兩個數，分別比較大小、相等與是否同奇偶。'),
        L('C｜if、elif、else：程式的岔路', 'if 是「如果」。如果條件成立就做事；若第一個條件不成立，可以用 elif 繼續問；所有條件都不成立時，else 處理剩下情況。', 'a = int(input())\nif a == 2:\n    print("A 等於 2")\nelif a > 2:\n    print("A 大於 2")\nelse:\n    print("A 小於 2")', '若輸入 5：先問 a==2，False；再問 a>2，True；輸出「大於 2」後結束。\n縮排的 print 才屬於該條件。', '漏冒號；縮排錯誤；用三個獨立 if 造成多個分支同時執行；條件由寬到窄導致後面永遠到不了。', '輸入成績，輸出 A、B、C、D 或不及格。'),
        L('D｜and、or、not：組合條件', 'and 是「而且」，兩邊都 True 才成立；or 是「或」，至少一邊 True 就成立；not 是把答案反過來。', 'age = 16\nprint(0 < age and age <= 18)\nprint(age < 0 or age > 120)\nprint(not (age == 16))', '第一行問年齡是否在 1 到 18 間。\n第二行問是否為不合理年齡。\n第三行把「age 等於 16」的 True 反轉成 False。', '長條件不加括號；把 and/or 當成文字；不知道短路運算。', '設計一個登入檢查：帳號正確而且密碼正確才能通過。')
      ]),
      C('第 5 章｜迴圈：讓電腦重複做事', '分清 for、while、巢狀迴圈，知道不同情境該用哪一種。', [
        L('A｜什麼情境用 for？', '當你知道要做幾次，或要依序讀一串資料時，使用 for。range 最常用來產生次數；for 也能逐一讀串列、字串。', 'total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)', 'range(1,6) 依序給 i 1、2、3、4、5。\ntotal 從 0 開始，逐輪加上 i。\n最後得到 15。', '以為 range 的右端包含 6；把累積變數放進迴圈裡重設；不知道 i 每輪會改變。', '用 for 計算 1 到 n、所有偶數、所有 3 的倍數的總和。'),
        L('B｜什麼情境用 while？', '當你不知道要做幾次，而是要「直到某個條件不成立」才停止時，使用 while。while 必須有會改變的狀態。', 'n = int(input())\ncount = 0\nwhile n > 0:\n    count += 1\n    n //= 10\nprint(count)', '只要 n>0 就繼續。\n每輪把 n 整除 10，刪掉最後一位。\nn 最終變成 0，迴圈停止。', '忘記更新 n 造成無限迴圈；n=0 時答案未處理；把 while 當成 for 的替代品卻沒有停止條件。', '用 while 反轉一個正整數，並處理輸入 0。'),
        L('C｜break、continue 與迴圈控制', 'break 立刻離開整個迴圈；continue 跳過本輪剩下的程式，直接開始下一輪。它們適合處理找到答案或跳過不需要資料的情況。', 'for x in [3, -1, 0, 5]:\n    if x < 0:\n        continue\n    if x == 0:\n        break\n    print(x)', 'x=3 時輸出。\nx=-1 時 continue，跳過後面。\nx=0 時 break，整個 for 停止，5 不會處理。', '把 break 當成跳過一輪；continue 後還期待執行下面程式；過度使用造成流程難讀。', '讀取一串數字，忽略負數，遇到 0 停止並計算正數總和。'),
        L('D｜巢狀迴圈與表格', '巢狀迴圈是迴圈裡還有迴圈。外層通常表示列或第一個選擇，內層表示欄或第二個選擇。', 'for row in range(3):\n    for col in range(4):\n        print(f"({row},{col})", end=" ")\n    print()', '每個 row 都會讓 col 完整跑 0 到 3。\n因此共有 3×4=12 個座標。\n內層結束後外層再換下一列。', 'print 放錯層；沒有意識到時間是 O(rows×cols)；row/col 顛倒。', '印出九九乘法表，並用 row、col 表示座位圖。')
      ]),
      C('第 6 章｜串列、字串與函式', '開始處理一批資料，並用函式整理重複的工作。', [
        L('A｜串列 list：一排有順序的資料', '串列把多筆資料放在同一個變數中。索引從 0 開始；可以用 append 加到最後，用 len 取得數量。', 'scores = [80, 95, 70]\nprint(scores[0])\nscores.append(88)\nprint(len(scores))', 'scores[0] 是第一筆 80。\nappend 後串列多一筆 88。\nlen 會得到 4。', '以為第一個索引是 1；索引超出範圍；用 = 複製串列卻不知道兩個名稱指同一份資料。', '讀入成績串列，求總和、平均、最大與最小。'),
        L('B｜字串：可以逐字處理的文字', '字串是一段有順序的字元，也能用索引、切片與 for。切片 s[a:b] 取 a 到 b-1，不包含 b。', 'word = "Python"\nprint(word[0])\nprint(word[1:4])\nfor ch in word:\n    print(ch)', 'word[0] 是 P。\nword[1:4] 是 yth。\nfor 會依序拿出 P、y、t、h、o、n。', '以為切片包含右端；直接修改 word[0]；忘記大小寫不同。', '統計一個字串中母音數量，並判斷是否為回文。'),
        L('C｜函式 def 與 return', '函式是取了名字的一段步驟。參數是交給函式的資料；return 是函式算好後交回的答案。', 'def is_even(x):\n    return x % 2 == 0\n\nresult = is_even(8)\nprint(result)', '呼叫 is_even(8) 時，x 得到 8。\n函式計算 8%2==0，回傳 True。\nresult 保存 True。', '把 print 當成 return；忘記 return；函式內外使用同名變數卻不理解作用範圍。', '寫 maximum(a,b)、celsius_to_fahrenheit(c)、count_vowels(text)。')
      ])
    ]},
    { name: '中級', color: '#3B82F6', subtitle: '整理資料，建立可重複的解題方法', chapters: [] },
    { name: '中高級', color: '#F59E0B', subtitle: '建立 APCS 實作題策略與效率觀念', chapters: [] },
    { name: '高級', color: '#8B5CF6', subtitle: '以演算法解決大型與複雜問題', chapters: [] }
  ];
  // 中級至高級暫時保留既有章節，讓新版初級教材可獨立替換且不遺失進階內容。
  if (previousCurriculum) {
    for (const levelIndex of [1, 2, 3]) {
      if (previousCurriculum[levelIndex]?.chapters?.length) {
        window.APCS_CURRICULUM[levelIndex].chapters = previousCurriculum[levelIndex].chapters;
      }
    }
  }
})();
