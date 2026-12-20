// APCS Python 四階段教材。內容以完全沒有程式經驗的高中生為對象重新編寫。
const lesson = (title, explain, code, steps, mistakes, practice) => ({title, explain, code, steps, mistakes, practice});
const chapter = (title, goal, lessons) => ({title, goal, lessons});

window.APCS_CURRICULUM = [
 {name:'初級', color:'#10B981', subtitle:'從完全零基礎開始，建立程式思考', chapters:[
  chapter('第 1 章｜程式、輸入與輸出','先理解程式是按照順序執行的指令，學會和使用者交換資料。',[
   lesson('A｜程式到底是什麼','程式不是魔法，而是一份寫給電腦看的步驟清單。電腦不會猜我們的意思，所以每一步都必須寫清楚。先從「拿資料、處理資料、顯示結果」三件事開始。','name = input("請輸入名字：")\nprint("你好，" + name)','1. input 讀入一行文字。\n2. 文字先放進 name。\n3. print 把兩段文字接起來顯示。','把 input 當成數字；忘記字串要用引號；把變數名稱拼錯。','讀入城市名稱，輸出「我住在城市」。'),
   lesson('B｜變數像有名字的盒子','變數是幫資料取名字。`score = 80` 可以想成把 80 放進一個叫 score 的盒子；之後寫 score，就是取出盒子裡的資料。','score = 80\nbonus = 5\nscore = score + bonus\nprint(score)','等號不是數學上的「相等」，而是把右邊算出的結果放到左邊。先算 80+5，再把 85 放回 score。','把 `score = score + 5` 誤認成數學矛盾；變數尚未指定就使用；大小寫混用。','建立 price、quantity，計算總價。'),
   lesson('C｜輸入的資料為什麼要轉型','input() 讀到的永遠是文字。即使畫面輸入 12，Python 先看到的是 "12"；要計算就必須轉成 int。','a = int(input())\nb = int(input())\nprint(a + b)','1. input 讀到 "12"。\n2. int("12") 變成整數 12。\n3. 12+5 才是數學加法。','文字的 "12" 和 "5" 相加會變成 "125"；忘記 int；輸入空白分隔資料卻只讀一個 input。','讀入三個整數，輸出總和與平均。')
  ]),
  chapter('第 2 章｜型別、運算與表達式','知道資料種類，才能知道資料可以做什麼。',[
   lesson('A｜四種最常用型別','整數 int 用來計數，浮點數 float 用來表示小數，字串 str 用來表示文字，布林值 bool 只有 True 或 False。','age = 16\nheight = 170.5\nname = "小安"\nis_student = True\nprint(type(age))','先看資料用途再選型別：人數通常是 int，身高可能是 float，姓名是 str，是否通過是 bool。','True 和 "True" 不一樣；數字和文字不能直接相加；把小數強制轉 int 會捨去小數。','使用 type() 檢查六個不同資料的型別。'),
   lesson('B｜算術運算與餘數','加減乘除處理數值；整除 // 取得商，% 取得餘數，** 計算次方。餘數是 APCS 判斷週期、奇偶與輪流分組的重要工具。','n = 17\nprint(n // 5)\nprint(n % 5)\nprint(2 ** 3)','17 除以 5，商是 3、餘數是 2。若 n % 2 == 0，代表 n 是偶數。','把 / 和 // 混淆；忘記運算優先順序；除數為 0。','判斷輸入數字是奇數還是偶數，並計算幾打幾個。'),
   lesson('C｜布林值與比較','比較不是直接得到數字，而是得到「是或否」。這個結果可以放進變數，也可以交給 if 判斷。','age = 16\nis_adult = age >= 18\nprint(is_adult)','`age >= 18` 可以讀成「age 大於或等於 18 嗎？」答案是 False。`==` 是比較，`=` 是指定。','把 == 寫成 =；比較文字時大小寫不同；以為 if 需要寫 True。','輸入分數，建立 passed 變數判斷是否及格。')
  ]),
  chapter('第 3 章｜條件判斷','學會讓程式根據不同情況做不同事情。',[
   lesson('A｜if：如果條件成立','if 的意思是「如果」。Python 先檢查條件，只有條件是 True 才執行縮排的內容。','score = int(input())\nif score >= 60:\n    print("及格")','冒號表示條件後面要開始一個區塊；縮排表示哪些指令屬於這個 if。','忘記冒號；縮排不一致；把需要執行的 print 寫在 if 外面。','判斷溫度是否超過 30 度。'),
   lesson('B｜elif：否則如果','如果第一個條件不成立，可以接著問下一個問題。elif 就是「否則如果」，程式由上往下判斷，遇到第一個成立的條件就停止。','a = int(input())\nif a == 2:\n    print("等於 2")\nelif a > 2:\n    print("大於 2")','當 a=5：先問 a==2，不成立；再問 a>2，成立，印出大於 2；else 不會執行。','條件順序不合理；忘記前面的條件已經排除某些情況；把 elif 寫成獨立的 if。','將分數分成 A、B、C、D 四個等級。'),
   lesson('C｜else：其他所有情況','else 代表前面所有條件都不成立時的做法。它不需要再寫條件，因為它接住剩下的情況。','n = int(input())\nif n > 0:\n    print("正數")\nelif n < 0:\n    print("負數")\nelse:\n    print("零")','三種情況互相涵蓋，且不會重疊。else 必須放在最後，並且只會在前面都失敗時執行。','把 else 寫在 if 前面；以為 else 還需要條件；漏掉等於 0 的情況。','製作簡單的票價分類器。')
  ]),
  chapter('第 4 章｜迴圈與重複','當同一件事要做很多次，使用迴圈而不是複製很多行程式。',[
   lesson('A｜for 與 range','for 會逐一取出資料。range(1, 6) 產生 1、2、3、4、5，右邊界 6 不包含。','total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)','每一輪 i 會換成下一個數字；total 保存目前累積結果。寫迴圈前先回答「跑幾次」。','以為 range(1,6) 包含 6；忘記累加變數初值；把 total 寫在迴圈內重設。','計算 1 到 n 的總和與偶數總和。'),
   lesson('B｜while 與停止條件','while 適合「只要條件成立就繼續」。和 for 不同，必須自己改變狀態，否則會無限迴圈。','n = int(input())\nwhile n > 0:\n    print(n % 10)\n    n //= 10','每輪刪掉數字的最後一位，n 會逐步變小，最後成為 0。','忘記更新 n；條件永遠成立；處理 n=0 時沒有先想清楚。','計算數字有幾位、各位數總和。'),
   lesson('C｜巢狀迴圈','迴圈裡面再放迴圈，可處理表格與座標。外層通常代表列，內層代表欄。','for row in range(3):\n    line = ""\n    for col in range(4):\n        line += "*"\n    print(line)','外層每跑一次，內層會完整跑完一次，所以總次數是 3*4。print 要放在內層結束後才會每列換行。','縮排放錯；以為內層只執行一次；忽略時間複雜度 O(rows*cols)。','印出九九乘法表或指定大小的星號矩形。')
  ]),
  chapter('第 5 章｜串列、字串與函式','把一批資料整理起來，並把重複工作包成可使用的小工具。',[
   lesson('A｜串列與索引','list 是有順序的資料列。索引從 0 開始，a[0] 是第一個元素，a[-1] 是最後一個。','numbers = [8, 3, 5]\nprint(numbers[0])\nnumbers.append(10)\nprint(len(numbers))','append 放到最後；len 計算長度；走訪串列通常使用 for。','索引從 1 開始的錯誤想法；空串列取索引；走訪時同時刪除元素。','讀入多個成績，求最大值、最小值與平均。'),
   lesson('B｜字串是文字的串列','字串也能索引與切片。s[1:4] 取索引 1、2、3；split 可以切成單字，join 可以重新組合。','s = "APCS Python"\nprint(s[0:4])\nwords = s.split()\nprint("-".join(words))','把文字問題拆成「切開、逐字走訪、計數、重新組合」。','切片右端不包含；把字串當成可直接修改的串列；忘記 strip 去除換行。','判斷回文、統計母音、找出最長單字。'),
   lesson('C｜函式與 return','函式是有名字的步驟。參數是帶進來的資料，return 是把答案交回去。','def is_even(x):\n    return x % 2 == 0\n\nif is_even(8):\n    print("偶數")','先寫函式的「輸入」和「輸出」，再寫中間處理。return 後面的程式不會繼續執行。','忘記 return；把 print 當成 return；函式內外變數混淆。','寫 is_prime、maximum、count_vowels 三個函式。')
  ])
 ]},
 {name:'中級', color:'#3B82F6', subtitle:'整理資料，開始獨立解題', chapters:[
  chapter('第 6 章｜串列與資料處理','從一筆資料進步到處理整批資料。',[
   lesson('A｜走訪、累加與統計','面對一串數字，先決定要累加、計數、找極值，還是保留符合條件的資料。','nums = [3, -1, 4, -2]\npositive = 0\ntotal = 0\nfor x in nums:\n    if x > 0:\n        positive += 1\n        total += x','初始化答案，再逐一處理每個元素。最大值的初始值不要隨便設成 0，可能全部都是負數。','初始值錯誤；只處理部分元素；把計數和總和混成同一個變數。','統計及格人數、最大連續上升長度。'),
   lesson('B｜切片與複製','切片可取得一段資料；a[:] 會建立淺複製，避免修改新資料時直接改到原本串列。','a = [1, 2, 3, 4]\nb = a[1:3]\nb[0] = 99\nprint(a, b)','右邊界不包含；step 可控制間隔；[::-1] 可反轉。','以為 b=a 會複製；忘記切片邊界；對巢狀串列忽略淺複製。','把串列切成前半與後半，並反轉每一段。'),
   lesson('C｜生成式與可讀性','串列生成式能快速建立新串列，但複雜邏輯仍應使用一般 for，讓初學者和自己未來都看得懂。','squares = [x * x for x in range(1, 6)]\nevens = [x for x in range(20) if x % 2 == 0]','先把生成式翻譯成一般 for，再理解它只是簡化寫法。','一行塞太多條件；把生成式當成提高速度的魔法；忽略記憶體。','用一般 for 與生成式各寫一次篩選程式。')
  ]),
  chapter('第 7 章｜字典、集合與計數','用適合的資料結構快速查找與統計。',[
   lesson('A｜字典是查表工具','dict 用 key 找 value，就像用學號查姓名。查找不必逐一比較，適合計數與對應資料。','score = {"Amy": 90, "Bob": 75}\nprint(score.get("Amy", 0))\nscore["Cat"] = 88','get 在 key 不存在時使用預設值；直接 score[key] 找不到會發生 KeyError。','把 key 寫成不可用的串列；忘記預設值；修改字典時走訪同一個字典。','統計每個字出現次數，找出出現最多次的字。'),
   lesson('B｜集合與去重','set 不保存重複資料，適合問「這個東西以前看過嗎？」。','seen = set()\nfor x in [3, 1, 3, 2, 1]:\n    seen.add(x)\nprint(len(seen))','集合的順序不應依賴；in 通常比在長串列中搜尋有效率。','需要順序卻使用 set；把集合當成索引；修改集合時忘記 add/discard。','找兩組名單的共同成員與只出現一次的資料。'),
   lesson('C｜資料結構選擇','串列保留順序，字典做對應，集合做去重。解題前先問資料最常被怎麼使用。','count = {}\nfor ch in "banana":\n    count[ch] = count.get(ch, 0) + 1\nprint(count)','「操作」決定結構，不是資料長相決定結構。','所有資料都用 list；需要計數卻每次重新 count；忽略 key 是否唯一。','同一題分別用 list、dict 寫出並比較。')
  ]),
  chapter('第 8 章｜排序、函式與模組化','讓程式可以處理更大資料，也更容易測試。',[
   lesson('A｜排序規則','排序前要定義比較規則。key 可以抽出資料的某個欄位，tuple 可以表示多層排序。','items = [("Amy", 85), ("Bob", 92)]\nitems.sort(key=lambda x: (-x[1], x[0]))','先比分數降冪，再比名字升冪。sorted 產生新串列，sort 修改原串列。','忘記 reverse 方向；排序 key 回傳錯資料；相同值的規則不清楚。','依總分、姓名、年齡做三層排序。'),
   lesson('B｜函式拆解大問題','把讀取、處理、輸出分開，能分別測試。主程式應像一份清楚的解題流程。','def solve(nums):\n    return max(nums) - min(nums)\n\nnums = list(map(int, input().split()))\nprint(solve(nums))','函式越小越容易確認正確性；先寫幾個小函式，再組成 solve。','函式依賴外部變數；參數名稱不清楚；一個函式同時讀入、計算、輸出太多事。','把成績統計題拆成 read、solve、report。'),
   lesson('C｜複雜度第一次分析','複雜度是在資料變大時，估算程式會增加多少工作。一次走訪通常 O(n)，兩層完整走訪通常 O(n²)。','for i in range(n):\n    for j in range(n):\n        pass','先數最主要的迴圈，再忽略常數。n=100 和 n=100000 的差異，會讓 O(n²) 從可行變成超時。','只看程式行數；忽略巢狀迴圈；以為 Python 快就能忽略複雜度。','估算三段不同迴圈的複雜度。')
  ]),
  chapter('第 9 章｜模擬與前綴和','把題目敘述變成清楚的狀態與快速查詢。',[
   lesson('A｜模擬題的狀態','模擬題不是照文字亂寫，而是先列出目前狀態，再寫每一步如何改變狀態。','position = 0\nfor command in ["R", "R", "L"]:\n    if command == "R": position += 1\n    else: position -= 1\nprint(position)','用表格追蹤 step、command、舊狀態、新狀態。','漏掉某種指令；更新順序錯誤；沒有處理邊界。','模擬機器人、排隊、撲克牌操作。'),
   lesson('B｜二維資料與座標','地圖用 grid[row][col] 表示。走四方向時要先算新座標，再檢查是否越界。','dr = [-1, 1, 0, 0]\ndc = [0, 0, -1, 1]\nfor k in range(4):\n    nr, nc = r + dr[k], c + dc[k]','外層是列、內層是欄；row 和 col 不要顛倒。','沒有檢查邊界；共用同一列造成資料互相影響；使用 [[0]*c]*r。','計算地圖中每個位置的鄰居數量。'),
   lesson('C｜前綴和','前綴和把「很多次區間加總」從每次 O(n) 降成建立 O(n)、查詢 O(1)。','a = [2, 4, 1, 3]\np = [0]\nfor x in a: p.append(p[-1] + x)\n# [l, r] 的總和\nprint(p[r + 1] - p[l])','p[i] 代表前 i 個數的總和；右界公式一定要多加 1。','把 p[i] 定義搞錯；區間邊界少一格；忘記 p[0]=0。','完成多次區間查詢，並與暴力答案比較。')
  ]),
  chapter('第 10 章｜搜尋與解題流程','學會從暴力想法逐步改良成有效率解法。',[
   lesson('A｜線性搜尋','逐一檢查是最直接的搜尋。它不需要排序，時間 O(n)，適合資料量小或資料沒有規律的情況。','for i, x in enumerate(a):\n    if x == target:\n        print(i)\n        break','先確認是否找到，再決定要回傳位置、次數或 True/False。','找到後沒有 break；找不到時沒有處理；誤以為排序後的位置仍是原位置。','找出第一次與最後一次出現的位置。'),
   lesson('B｜二分搜尋的必要條件','二分搜尋不是比線性搜尋「更帥」，而是利用有序資料的規律。沒有單調性就不能任意丟掉一半。','a = sorted(a)\nleft, right = 0, len(a) - 1\nwhile left <= right:\n    mid = (left + right) // 2\n    if a[mid] < target: left = mid + 1\n    else: right = mid - 1','每次丟掉的資料都必須確定不可能是答案。','範圍沒有變小；mid 計算錯；把「第一個 >=」寫成「找到任意一個」。','寫 lower_bound 與 upper_bound。'),
   lesson('C｜讀題到提交的流程','先畫輸入資料、手算範例，再寫最直接解法；接著看資料範圍，判斷是否需要優化。','def solve():\n    # 讀入\n    # 建立資料結構\n    # 處理\n    # 輸出\n    pass','每次提交前檢查最小值、最大值、全部相同、答案在邊界與空情況。','一開始就套模板；沒有驗證樣例以外的資料；只測正常情況。','為一題簡單模擬題寫出完整解題紀錄。')
  ])
 ]},
 {name:'中高級', color:'#F59E0B', subtitle:'掌握 APCS 實作題的核心策略', chapters:[
  chapter('第 11 章｜堆疊、佇列與 BFS','理解資料進出順序，並用 BFS 解無權最短路徑。',[
   lesson('A｜堆疊與括號','堆疊像疊盤子，最後放入的最先拿出。括號配對正好需要記住最近尚未配對的左括號。','stack = []\nfor ch in s:\n    if ch == "(": stack.append(ch)\n    elif ch == ")":\n        if not stack: print("錯誤"); break\n        stack.pop()','遇到左括號放入，遇到右括號取出；結束後 stack 必須為空。','只檢查數量不檢查順序；空 stack 還 pop；忘記最後檢查。','處理多種括號類型。'),
   lesson('B｜BFS 與最短距離','佇列先進先出，BFS 會逐層擴散。無權圖每走一條邊成本相同，因此第一次到達就是最短。','from collections import deque\nq = deque([start])\ndist[start] = 0\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)','dist 陣列同時避免重複走訪與保存答案。','把 BFS 寫成 stack；重複加入節點；把有權圖直接套 BFS。','迷宮最少步數、社交網路最少轉接次數。'),
   lesson('C｜BFS 的狀態不只座標','有些狀態需要座標加上鑰匙、剩餘次數或方向。visited 必須記錄完整狀態。','state = (r, c, keys)\nq = deque([state])\nvisited = {state}','若只記錄 (r,c)，可能把拿到鑰匙與沒拿到鑰匙視為同一格，造成錯誤。','狀態少記一個條件；把可變串列放進 set；距離更新不一致。','迷宮中允許破一面牆的最短路徑。')
  ]),
  chapter('第 12 章｜貪心與掃描線','知道什麼時候局部選擇可靠，並處理區間事件。',[
   lesson('A｜貪心不是猜答案','貪心每一步選現在最好的，但必須說明這個選擇可以出現在某個最佳解裡。','activities.sort(key=lambda x: x[1])\nend = -1\nfor start, finish in activities:\n    if start >= end:\n        answer += 1\n        end = finish','活動選擇挑結束最早者，留下最多空間。這是可證明的貪心，不是所有題目都能如此。','用直覺代替證明；只測幾組資料；把找零問題一律貪心。','找出最多互不重疊活動。'),
   lesson('B｜掃描線事件','將區間轉為開始 +1、結束 -1 事件，再按時間掃描維護 active。','events = []\nfor l, r in intervals:\n    events.append((l, 1))\n    events.append((r, -1))\nfor time, change in sorted(events):\n    active += change','同一時間事件的處理順序要配合端點定義；先用時間軸畫出來。','忽略端點是否包含；事件符號寫反；只排序 l 沒排序完整事件。','最大同時上課數、區間重疊長度。'),
   lesson('C｜貪心失敗與 DP','若現在看起來最好的選擇可能阻止未來更好的組合，就要保留多種狀態，通常使用 DP。','coins = [1, 3, 4]\n# amount=6 時貪心 4+1+1，不如 3+3\nprint("需要比較多種選擇")','用小範例找出貪心反例，是檢查想法的好方法。','看到能排序就以為能貪心；沒有找反例；不比較暴力答案。','為找零題寫貪心與 DP 並比較。')
  ]),
  chapter('第 13 章｜二分答案與效率','將「答案是否可行」轉成單調判斷，處理大型資料。',[
   lesson('A｜可行性函式','二分答案的程式核心是 possible(x)：回答「答案猜 x 是否能完成？」。','def possible(limit):\n    used = 1\n    current = 0\n    for x in a:\n        if current + x > limit:\n            used += 1; current = x\n        else: current += x\n    return used <= k','若 limit 變大，需要的組數不會變多，這就是單調性。','possible 寫錯；邊界答案沒有包含；用太小的 right。','把工作分成 k 組，求最大組和的最小值。'),
   lesson('B｜複雜度估算','大資料不是靠電腦硬撐，而是靠演算法降低工作量。O(n log n) 通常可處理比 O(n²) 大得多的資料。','a.sort()\n# 排序 O(n log n)\nfor x in a:\n    check(x)\n# 整體仍約 O(n log n)','看最慢的主要部分，不要只數程式行數。','把二分搜尋寫在每個元素內卻忽略總複雜度；重複排序。','分析三種解法的時間與記憶體。'),
   lesson('C｜測資與邊界','用最小、最大、空、全相同、嚴格遞增、嚴格遞減資料測試。','tests = [[], [1], [1,1,1], [1,2,3], [3,2,1]]','邊界測資不是最後才補，而是設計解法時就用來驗證假設。','只測範例；沒有測找不到；沒有測最大限制。','為一題二分答案列出至少六組測資。')
  ]),
  chapter('第 14 章｜圖與搜尋建模','把地圖、關係與移動問題轉成節點與邊。',[
   lesson('A｜圖的兩種表示','鄰接串列保存每個節點的鄰居，適合邊少的圖；鄰接矩陣查詢兩點是否相連快，但耗費 O(V²) 空間。','graph = [[] for _ in range(n)]\nfor u, v in edges:\n    graph[u].append(v)\n    graph[v].append(u)','讀題時先決定圖是有向還是無向、邊是否有權重。','邊只加入一個方向；節點編號 0/1 起始搞錯；忘記圖可能不連通。','建立城市道路圖並找連通區塊。'),
   lesson('B｜DFS、BFS 與 visited','DFS 一條路走到底，BFS 一層一層走。兩者都需要 visited 避免重複與環。','def dfs(u):\n    visited[u] = True\n    for v in graph[u]:\n        if not visited[v]: dfs(v)','選 DFS 或 BFS 取決於題目要的是走訪結構、連通區塊，還是無權最短距離。','把 DFS 當最短路徑；忘記 visited；遞迴深度過深。','計算島嶼數量與最大島嶼面積。'),
   lesson('C｜Dijkstra 入門','當邊權重非負時，用優先佇列每次取目前距離最小的節點，鬆弛它的鄰邊。','import heapq\ndist = [float("inf")] * n\ndist[s] = 0\npq = [(0, s)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d != dist[u]: continue\n    for v, w in graph[u]:\n        if d + w < dist[v]:\n            dist[v] = d + w\n            heapq.heappush(pq, (dist[v], v))','過期距離要跳過；負權邊不能直接使用 Dijkstra。','只更新一次節點；忘記把新距離放回 heap；無限大處理錯誤。','加權道路最短時間。')
  ]),
  chapter('第 15 章｜樹與綜合題','從圖的特殊情況理解樹，並整合 APCS 解題流程。',[
   lesson('A｜樹的父子與深度','樹是沒有環的連通圖。選根後，每個節點有父親、孩子、深度與子樹。','def dfs(u, parent, depth):\n    dep[u] = depth\n    for v in tree[u]:\n        if v != parent: dfs(v, u, depth + 1)','樹上 DFS 常帶 parent 避免走回頭路；從子節點回來後可合併子樹資訊。','把樹當有向圖卻漏掉反向邊；沒有 parent；根節點深度定義不一致。','計算每個節點深度與子樹大小。'),
   lesson('B｜樹上 DP 與路徑','先向下傳遞資訊，再從孩子回來時合併。這是樹上 DP 的基本模式。','def dfs(u, parent):\n    size[u] = 1\n    for v in tree[u]:\n        if v == parent: continue\n        dfs(v, u)\n        size[u] += size[v]','每個子樹只處理一次，因此通常是 O(V)。','合併前沒有先算孩子；重複走訪父節點；忽略樹可能很深。','找最大子樹、葉節點數量與樹高。'),
   lesson('C｜完整解題清單','讀題、定義資料、先寫暴力、估算複雜度、選資料結構、用邊界測資驗證，最後才整理程式。','def solve():\n    data = read_input()\n    answer = make_solution(data)\n    print(answer)\n\nif __name__ == "__main__":\n    solve()','高分不是靠記住最多模板，而是能把文字轉成狀態、限制與可驗證的步驟。','看到熟悉關鍵字就套演算法；沒有證明；沒有測最大資料。','選一題 APCS 實作題，寫出完整解題報告。')
  ])
 ]},
 {name:'高級', color:'#8B5CF6', subtitle:'從演算法基礎走向 APCS 高級分', chapters:[]}
];

window.APCS_CURRICULUM[0].chapters.unshift(
 chapter('第 0 章｜Python 與資料的世界','在寫第一個真正的題目以前，先認識電腦、程式、資料與型別。這一章不追求速度，只追求每個名詞都真的懂。',[
  lesson('A｜電腦為什麼需要程式','電腦很會執行，但不會自己理解目的。程式就是我們寫給電腦的一串明確步驟；每一行都要告訴它要做什麼。','print("第一步：拿出資料")\nprint("第二步：計算")\nprint("第三步：顯示答案")','把程式想成食譜：材料是資料，步驟是指令，完成的菜是輸出。電腦會從上到下執行，除非我們用條件或迴圈改變流程。','不要一開始背語法；先讀懂每一行的目的。','把刷牙、泡麵、計算兩數總和各寫成三到五個步驟。'),
  lesson('B｜資料是什麼','資料就是程式要保存、計算或判斷的內容。例如年齡是數字，姓名是文字，是否及格是是非問題。不同資料適合不同型別。','age = 16\nname = "小安"\npassed = True\nprint(age, name, passed)','先問「這個資料代表什麼？」再選型別：要計數用整數，要描述文字用字串，要表示是或否用布林值。','把「16」和 16 混淆；把「是」寫成文字而不是布林值；沒有分清資料和資料的說明。','列出生日、身高、姓名、是否戴眼鏡各自的型別。'),
  lesson('C｜整數 int：沒有小數的數','整數是沒有小數部分的數：0、1、-3、2026 都是整數。它常用來計數、表示分數、索引與位置。','students = 35\ntemperature = -2\nprint(students + 5)\nprint(type(students))','整數可以加減乘、整除與取餘數。`type(資料)` 可以詢問 Python 認為資料是哪一型。','負數也是整數；不要把數字寫在引號裡，否則會變成文字。','用整數表示班級人數、剩餘座位與遊戲分數。'),
  lesson('D｜浮點數 float：帶小數的數','浮點數是可以表示小數的數，例如 3.14、170.5、-0.25。它適合身高、重量、平均值等資料。','height = 170.5\nweight = 60.2\nbmi = weight / (height / 100) ** 2\nprint(bmi)','`/` 通常會產生浮點數。浮點數因為電腦儲存方式可能有非常小的誤差，判斷時不要盲目使用 `==`。','把 3.14 寫成文字；以為所有小數都能精確保存；輸出時沒有考慮需要幾位小數。','計算三科平均與圓形面積。'),
  lesson('E｜字串 str：給人看的文字','字串是一串文字，必須用單引號或雙引號包起來。數字只要放進引號，就不再是拿來計算的數字。','name = "Amy"\nnumber_text = "12"\nprint(name + " 同學")\nprint(number_text + "3")','最後一行是文字接合，結果是 "123"，不是 15。要計算必須寫 `int(number_text) + 3`。','引號沒有成對；文字與整數直接相加；以為 input 讀到的是數字。','將姓名、班級與座號組合成一句自我介紹。'),
  lesson('F｜布林值 bool：只有 True 或 False','布林值用來表示一個問題的答案：成立是 True，不成立是 False。它是 if 判斷的基礎。','age = 16\nis_adult = age >= 18\nprint(is_adult)\nprint(type(is_adult))','先計算 `age >= 18`，得到 False，再把 False 存入 is_adult。布林值不是文字，True 和 "True" 不同。','True/False 大小寫錯誤；把比較運算寫成指定運算；把布林值放進引號。','建立 is_even、is_passed、is_empty 三個布林變數。'),
  lesson('G｜型別轉換：資料可以換種類','同一個內容可以轉成另一種型別，但轉換必須合理。文字 "25" 可以變整數 25，文字 "hello" 不能變整數。','text = "25"\nnumber = int(text)\nprice = float("19.5")\nmessage = str(2026) + " 年"\nprint(number + 5, price, message)','常用轉換：int、float、str、bool。看到 input 時，先決定讀入資料要轉成什麼。','直接 int("3.2") 會錯誤；bool("False") 其實是 True，因為非空字串都算真值。','讀入兩個文字數字，轉換後計算總和。'),
  lesson('H｜表達式與結果','表達式是可以被計算出結果的寫法，例如 `3 + 4`、`age >= 18`、`name + "同學"`。變數只是把結果保存起來。','a = 3 + 4\nb = a * 2\nc = b >= 10\nprint(a, b, c)','讀表達式時由內到外計算，並注意括號、運算順序與型別。先預測結果，再讓 Python 印出來。','只看最後一行；忽略前面變數已被更新；把布林結果當成數字亂用。','為五個表達式寫出預測結果與實際結果。')
 ])
);

// 將既有 AP325 詳細課節轉成同一種章節資料格式，避免舊資料直接混進選單。
const legacyHigh = window.APCS_TUTORIAL?.[3]?.chapters || [];
const highGroups = new Map();
legacyHigh.forEach(item => {
 const match = item[0].match(/^第\s*(\d+)\s*章/);
 if (!match) return;
 const number = Number(match[1]);
 if (!highGroups.has(number)) highGroups.set(number, []);
 highGroups.get(number).push(lesson(item[0], item[1], item[2], item[3], item[4] || '請先用小測資驗證每一步。', '完成本課節後，請自行設計兩組正常測資與兩組邊界測資。'));
});
const highTitles = {19:'第 19 章｜遞迴與回溯',20:'第 20 章｜排序與二分搜尋',21:'第 21 章｜佇列、堆疊與優先佇列',22:'第 22 章｜貪心與掃描線',23:'第 23 章｜分治演算法',24:'第 24 章｜動態規劃',25:'第 25 章｜基本圖論',26:'第 26 章｜樹上演算法'};
const oldHighChapters = [];
for (const number of [19,20,21,22,23,24,25,26]) {
 const lessons = highGroups.get(number);
 if (lessons?.length) oldHighChapters.push(chapter(highTitles[number], '本章會從基本觀念開始，逐步建立可以實際解題的模型、資料結構與演算法。', lessons));
}
if (oldHighChapters.length) window.APCS_CURRICULUM[3].chapters = oldHighChapters;

// 高級內容沿用完整 AP325 章節資料，並在載入後由主程式整理成章節頁。
