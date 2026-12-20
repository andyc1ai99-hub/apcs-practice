// APCS Python 完整課程：給完全沒有程式經驗的學習者
window.APCS_TUTORIAL = [
 {name:'初級',color:'#10B981',subtitle:'從零開始建立程式思考',chapters:[
  ['第 1 章｜認識程式與 Python','程式就是把問題拆成電腦能一步一步執行的指令。先學會使用變數、輸入與輸出。','name = input("你的名字：")\nprint("你好，" + name)','重點：input() 得到的是文字；計算前要用 int() 或 float() 轉型。練習：讀入兩個整數，輸出總和、差、乘積。','常見錯誤：把文字和數字直接相加，或忘記括號。'],
  ['第 2 章｜數字、運算與布林值','Python 的整數、浮點數、字串和布林值各有用途。運算順序和數學一樣，括號可以讓意思更清楚。','a, b = map(int, input().split())\nprint(a // b, a % b)\nprint(a ** 2)','// 是整除、% 是餘數、** 是次方。APCS 常用餘數判斷奇偶、週期與輪流出現的情況。','常見錯誤：把 / 當成整除；負數整除的結果也要特別測試。'],
  ['第 3 章｜條件判斷','用 if、elif、else 讓程式依照資料做決定。寫條件前先列出所有可能情況。','score = int(input())\nif score >= 90:\n    print("A")\nelif score >= 60:\n    print("B")\nelse:\n    print("C")','比較運算子有 ==、!=、<、<=、>、>=；多個條件可用 and、or、not。','常見錯誤：把 == 寫成 =；縮排不一致；條件順序造成前面的分支先攔截。'],
  ['第 4 章｜迴圈與累加','for 適合知道次數的重複，while 適合「直到某件事發生」才停止的重複。','total = 0\nfor i in range(1, 11):\n    if i % 2 == 0:\n        total += i\nprint(total)','解題時先說清楚：迴圈跑幾次？每次改變什麼？何時停止？這三個問題能避免無限迴圈。','練習：算 1 到 n 的總和、找最大值、計算符合條件的數量。'],
  ['第 5 章｜巢狀迴圈與圖形','在迴圈裡再放迴圈，可以處理表格、座位、乘法表與逐格模擬。','for row in range(3):\n    line = ""\n    for col in range(4):\n        line += "*"\n    print(line)','外層通常代表第幾列，內層代表第幾欄。先用紙筆畫出小範例，再寫程式。','常見錯誤：把 print 放錯層，導致每個字元都換行。'],
  ['第 6 章｜函式與除錯習慣','函式是有名字的小工具。把重複的工作包起來，可以讓主程式短、容易測試。','def average(a, b):\n    return (a + b) / 2\n\nprint(average(70, 82))','學會看錯誤訊息、印出中間變數、用最小測資驗證。先確定函式的輸入和輸出，再寫內容。','練習：寫 is_prime、max_of_three、celsius_to_fahrenheit。']
 ]},
 {name:'中級',color:'#3B82F6',subtitle:'熟悉資料整理與可重複的解法',chapters:[
  ['第 7 章｜串列與索引','串列用來保存一串有順序的資料。索引從 0 開始，最後一個元素可用 -1 取得。','a = list(map(int, input().split()))\nprint(a[0], a[-1])\na.append(10)\na.sort()','掌握 append、pop、insert、remove、sort、reverse 和切片。','常見錯誤：走訪時同時刪除元素；索引超出範圍。'],
  ['第 8 章｜字串處理','字串可以切片、尋找、取代與分割，APCS 題目常把文字當成資料處理。','s = input().strip()\nwords = s.split()\nprint("-".join(words))\nprint(s.count("a"))','熟悉 len、split、join、strip、find、replace、lower。','練習：統計母音、反轉字串、判斷回文、解析以空白分隔的資料。'],
  ['第 9 章｜串列走訪與統計','看到一批資料時，先決定要累加、計數、找極值，還是保留符合條件的資料。','nums = list(map(int, input().split()))\nsmall = [x for x in nums if x < 0]\nprint(len(small), sum(small))','一次走訪通常是 O(n)，是初學者最重要也最穩定的解法。','常見錯誤：初始最大值設成 0，導致全為負數時答案錯誤。'],
  ['第 10 章｜字典與集合','字典用 key 找 value；集合用來去重與快速判斷某資料是否出現。','freq = {}\nfor x in input().split():\n    freq[x] = freq.get(x, 0) + 1\nprint(freq)','計數表是 APCS 很常見的技巧。集合的 in 通常比在串列中逐一搜尋更有效率。','練習：找出現最多次的字、統計成績分布、找兩組資料的交集。'],
  ['第 11 章｜排序與自訂規則','排序能把資料整理成方便處理的順序。先明確定義「誰應該排在前面」。','items = [("Amy", 85), ("Bob", 92)]\nitems.sort(key=lambda x: (-x[1], x[0]))','多條件排序可用 tuple；先比成績，成績相同再比名字。','常見錯誤：忘記 reverse=True，或排序後仍使用原本未排序的串列。'],
  ['第 12 章｜函式、作用域與模組','把輸入、處理、輸出分開，程式會更容易測試。學會使用標準函式庫。','from math import gcd\ndef reduce_fraction(a, b):\n    g = gcd(a, b)\n    return a // g, b // g','理解區域變數與參數，不要依賴函式外部會改變的變數。','練習：把一題長程式拆成 read、solve、print_answer 三個函式。']
 ]},
 {name:'中高級',color:'#F59E0B',subtitle:'建立 APCS 實作題的解題策略',chapters:[
  ['第 13 章｜二維串列與座標','地圖、棋盤、表格都可用 grid[row][col] 表示。先確認列、欄與邊界。','r, c = map(int, input().split())\ngrid = [list(map(int, input().split())) for _ in range(r)]\nprint(grid[0][0])','四方向移動常用 dr=[-1,1,0,0]、dc=[0,0,-1,1]。','常見錯誤：row、col 顛倒；沒有檢查 0 <= nr < r。'],
  ['第 14 章｜模擬題的狀態設計','模擬不是照文字亂寫，而是找出「目前狀態」與「每一步如何更新」。','position = 0\nfor command in input().split():\n    if command == "L": position -= 1\n    elif command == "R": position += 1\nprint(position)','先用一個小案例逐步寫出狀態表，再把每一步翻成程式。','練習：機器人移動、撲克牌操作、排隊與時間推進。'],
  ['第 15 章｜前綴和與區間查詢','如果很多次詢問一段總和，每次重新累加會很慢；前綴和能把查詢降到 O(1)。','a = [2, 4, 1, 3]\nprefix = [0]\nfor x in a: prefix.append(prefix[-1] + x)\nprint(prefix[3] - prefix[1])','prefix[i] 代表前 i 個數的總和，區間 [l, r] 答案是 prefix[r+1]-prefix[l]。','這是從暴力解法進步到有效率解法的重要範例。'],
  ['第 16 章｜搜尋與二分搜尋','在有序資料中找答案，可以每次排除一半範圍。','a = sorted([1, 4, 7, 9])\nleft, right = 0, len(a)-1\nwhile left <= right:\n    mid = (left + right) // 2\n    if a[mid] < 7: left = mid + 1\n    else: right = mid - 1','二分搜尋最重要的是定義「答案在左邊還是右邊」以及邊界如何移動。','常見錯誤：left/right 沒有縮小，造成無限迴圈。'],
  ['第 17 章｜堆疊、佇列與雙端佇列','堆疊是後進先出，佇列是先進先出。它們常用在括號、走訪與排程。','from collections import deque\nq = deque([1, 2])\nq.append(3)\nprint(q.popleft())','括號配對用 stack；逐層擴散通常用 queue。','練習：有效括號、迷宮最短步數、依序處理工作。'],
  ['第 18 章｜複雜度與測資分析','不只要得到正確答案，也要估算程式會做幾次。O(n)、O(n log n)、O(n²) 是基本語言。','for i in range(n):\n    for j in range(i):\n        pass','看到兩層完整迴圈通常是 O(n²)；排序通常是 O(n log n)。','先估算資料上限，再選演算法，避免小測資通過但大測資超時。']
 ]},
 {name:'高級',color:'#8B5CF6',subtitle:'邁向 APCS 高級分的抽象與演算法',chapters:[
  ['第 19 章｜遞迴與回溯','遞迴把大問題拆成小問題；回溯則是在嘗試選擇後，走不通就撤回。','def dfs(i, path):\n    if i == n:\n        print(path)\n        return\n    dfs(i + 1, path + [0])\n    dfs(i + 1, path + [1])','每個遞迴都要有停止條件；回溯要在返回前恢復狀態。','練習：排列、組合、迷宮、N 皇后與子集合。'],
  ['第 20 章｜圖與 BFS/DFS','把物件當節點、關係當邊。鄰接串列是儲存圖的常用方法。','from collections import deque\ng = [[1], [0, 2], [1]]\nq = deque([0]); seen = {0}\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if v not in seen: seen.add(v); q.append(v)','BFS 適合無權圖最短距離；DFS 適合連通區塊與結構走訪。','常見錯誤：忘記標記 visited，造成重複走訪甚至無限循環。'],
  ['第 21 章｜動態規劃一維與二維','DP 的三個步驟：定義狀態、找轉移、設定初始值。','dp = [0] * (n + 1)\nfor i in range(1, n + 1):\n    dp[i] = max(dp[i - 1], dp[i - 1] + value[i])','先問「dp[i] 代表什麼」，不要一開始就套公式。','練習：費氏數列、爬樓梯、最大子段和、0/1 背包。'],
  ['第 22 章｜貪心與正確性','貪心每一步選目前看起來最好的選擇。它速度快，但必須證明不會影響最佳答案。','coins = [25, 10, 5, 1]\namount = 63\nanswer = 0\nfor coin in coins:\n    answer += amount // coin\n    amount %= coin','遇到貪心要問：局部最佳是否能保證全域最佳？不是所有找零問題都能貪心。','把貪心和 DP、暴力結果在小測資比較，是驗證想法的好方法。'],
  ['第 23 章｜最短路徑與優先佇列','邊有不同權重時，BFS 不一定適用；Dijkstra 使用目前距離最小的節點逐步更新。','import heapq\ndist = [float("inf")] * n\ndist[0] = 0\npq = [(0, 0)]\nwhile pq:\n    d, u = heapq.heappop(pq)','優先佇列適合每次取出最小值。若有負權重，要改用其他方法。','重點：鬆弛邊、跳過過期距離、正確初始化無限大。'],
  ['第 24 章｜完整解題流程與考場策略','讀題、整理輸入輸出、手算範例、先寫暴力、分析限制、再優化，最後用邊界測資驗證。','def solve():\n    # 1. 讀入\n    # 2. 建立資料結構\n    # 3. 執行演算法\n    # 4. 輸出答案\n    pass\n\nif __name__ == "__main__":\n    solve()','高級分不只靠背語法，而是靠正確建模、複雜度分析與穩定除錯。','最後檢查：空資料、最小值、最大值、全部相同、答案在邊界、重複資料。']
 ]}
];

window.APCS_TUTORIAL[3].chapters.push(
 ['AP325 延伸 1｜遞迴的完整思考方式','把大問題拆成同樣形式的小問題。先找最小情況，再說明較大的答案如何由較小答案組成。','def power(a, n):\n    if n == 0:\n        return 1\n    half = power(a, n // 2)\n    if n % 2 == 0:\n        return half * half\n    return half * half * a','先問三件事：什麼時候停止？下一次呼叫的問題變小了嗎？回傳值如何組合？遞迴也可以用來描述樹與分治。','不要只背遞迴模板；要能畫出呼叫堆疊，確認每一層的參數與回傳值。來源：AP325-Python 第 1 章。'],
 ['AP325 延伸 2｜排序與二分搜尋','排序是把資料依規則排好；二分搜尋是在有序資料中，每次排除一半不可能的答案。','a = sorted([7, 2, 9, 4])\nleft, right = 0, len(a) - 1\nwhile left <= right:\n    mid = (left + right) // 2\n    if a[mid] == 7:\n        print(mid)\n        break\n    if a[mid] < 7: left = mid + 1\n    else: right = mid - 1','二分搜尋的關鍵不是程式碼，而是說清楚搜尋範圍、mid 的意義，以及每次為什麼能丟掉一半。來源：AP325-Python 第 2 章。','邊界錯誤最常見：請測試空串列、第一個元素、最後一個元素與找不到的情況。'],
 ['AP325 延伸 3｜佇列、堆疊與優先佇列','堆疊像疊盤子，最後放入的最先拿出；佇列像排隊，最先進入的最先處理；優先佇列則每次取出優先級最高的資料。','from collections import deque\nq = deque(["A"])\nq.append("B")\nprint(q.popleft())\n\nimport heapq\nh = []\nheapq.heappush(h, (2, "工作B"))\nheapq.heappush(h, (1, "工作A"))\nprint(heapq.heappop(h))','括號配對常用堆疊，廣度優先搜尋常用佇列，需要一直取得最小距離時常用優先佇列。來源：AP325-Python 第 3 章。','先辨認「資料進出順序」，再選結構；不要看到 queue 就套用，而要說明為什麼。'],
 ['AP325 延伸 4｜貪心與掃描線','貪心每一步選當下看起來最好的選擇；掃描線則把事件依時間排序，從左到右維護目前狀態。','events = [(1, 1), (3, -1), (2, 1), (4, -1)]\nactive = 0\nfor time, change in sorted(events):\n    active += change\n    print(time, active)','貪心必須回答「現在的最佳選擇為什麼不會害到最後答案」。若無法證明，應考慮 DP 或搜尋。來源：AP325-Python 第 4 章。','把事件排序後逐一處理，注意同一時間的事件順序可能影響答案。'],
 ['AP325 延伸 5｜分治演算法','把問題分成幾個較小的子問題，分別解決後再合併。合併排序就是先分開排序，再合併兩個有序結果。','def merge_sort(a):\n    if len(a) <= 1:\n        return a\n    mid = len(a) // 2\n    left = merge_sort(a[:mid])\n    right = merge_sort(a[mid:])\n    return merge(left, right)','分治的三步是分割、解決、合併。分析複雜度時，要想每層做多少工作、總共有幾層。來源：AP325-Python 第 5 章。','切割時要確保子問題真的變小，合併時要確認所有資料都被保留。'],
 ['AP325 延伸 6｜動態規劃進階','當不同路徑會重複遇到相同子問題，就把答案記住。DP 不是背公式，而是定義狀態與轉移。','dp = [0] * (n + 1)\ndp[0] = 1\nfor i in range(1, n + 1):\n    dp[i] = dp[i - 1]\n    if i >= 2:\n        dp[i] += dp[i - 2]','先寫出 dp[i] 的中文定義，再問最後一步可能從哪裡來，最後設定初始值與答案位置。來源：AP325-Python 第 6 章。','區分「狀態」與「答案」；若狀態不完整，轉移就會漏掉情況。'],
 ['AP325 延伸 7｜基本圖論','把對象當節點，把關係當邊。BFS 適合無權最短路徑，DFS 適合連通區塊、環與結構走訪。','from collections import deque\ng = [[1], [0, 2], [1]]\nseen = {0}\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    for v in g[u]:\n        if v not in seen:\n            seen.add(v); q.append(v)','建立圖時要決定使用鄰接串列或鄰接矩陣；走訪時一定要記錄 visited。來源：AP325-Python 第 7 章。','先畫小圖，再追蹤每次加入 queue 或遞迴的節點。'],
 ['AP325 延伸 8｜樹上演算法','樹是一種沒有環的連通圖。可以從根開始走訪，計算深度、子樹大小或由下往上合併資訊。','def dfs(u, parent):\n    size[u] = 1\n    for v in tree[u]:\n        if v == parent: continue\n        dfs(v, u)\n        size[u] += size[v]','樹的 DFS 常帶著 parent，避免走回上一個節點；後序處理適合先算子樹，再更新父節點。來源：AP325-Python 第 8 章。','先確認根節點與父子關係，再決定資料要從上往下傳，還是從下往上合併。']
);

// 遞迴與回溯完整入門：先建立直覺，再逐步增加難度。
window.APCS_TUTORIAL[3].chapters.unshift(
 ['第 19 章 A｜第一次認識遞迴','遞迴不是魔法，而是函式在工作還沒完成時，再呼叫自己處理一個更小的相同問題。想像拿一疊紙：先處理最上面一張，再把剩下的紙交給「同一個流程」處理。','def countdown(n):\n    if n == 0:\n        print("出發！")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)','執行順序是 3、2、1、出發。一定要找到兩件事：停止條件（n == 0）與變小的動作（n - 1）。','若 n 沒有變小，程式會無限呼叫自己。請先手算 n=0、n=1、n=3，再執行程式。'],
 ['第 19 章 B｜遞迴的呼叫堆疊','每次呼叫函式，Python 都會暫存這一層的變數與「回來後要做什麼」。這些暫存像一疊盤子，最後放上的那一層最先完成。','def total(n):\n    if n == 1:\n        return 1\n    rest = total(n - 1)\n    answer = n + rest\n    return answer\n\nprint(total(4))','total(4) 會等待 total(3)，total(3) 等待 total(2)，total(2) 等待 total(1)。回傳時才依序得到 1、3、6、10。','不要只看函式呼叫的順序，也要追蹤 return 回來後的程式。這是初學者最容易漏看的地方。'],
 ['第 19 章 C｜遞迴的三個問題','寫任何遞迴前，先回答：最小問題是什麼？更大的問題如何變小？小問題的答案如何組合成大問題？','def factorial(n):\n    if n == 0:\n        return 1\n    return n * factorial(n - 1)','以階乘為例：最小問題是 0! = 1；n! 可以拆成 n * (n-1)!；組合方式就是乘法。','如果答不出這三個問題，不要直接寫程式，先用文字描述，再畫 n=3 的呼叫圖。'],
 ['第 19 章 D｜從遞迴到回溯','回溯就是「做一個選擇、繼續往下、完成後把選擇撤銷」。例如產生所有只含 0 和 1 的長度 3 字串。','def generate(path):\n    if len(path) == 3:\n        print(path)\n        return\n    path.append(0)\n    generate(path)\n    path.pop()\n    path.append(1)\n    generate(path)\n    path.pop()\n\ngenerate([])','append 是做選擇，pop 是撤銷選擇。若忘記 pop，下一條路會帶著上一條路的資料，答案就會混在一起。','每次遞迴都要知道目前 path 代表什麼；停止時才輸出完整答案。'],
 ['第 19 章 E｜子集合：選或不選','對每個數字都有兩個選擇：放入答案，或不放入答案。n 個數字會有 2^n 個子集合。','def subsets(i, path):\n    if i == len(nums):\n        print(path[:])\n        return\n    subsets(i + 1, path)\n    path.append(nums[i])\n    subsets(i + 1, path)\n    path.pop()\n\nnums = [1, 2, 3]\nsubsets(0, [])','第一條分支是不選 nums[i]，第二條分支是選它。path[:] 是複製目前答案，避免之後 pop 改掉已輸出的內容。','先用 [1,2] 畫出二叉樹，再擴展到 [1,2,3]；不要一開始就用大資料測試。'],
 ['第 19 章 F｜排列：每個位置試一個未使用的數','排列和子集合不同：每個位置都要選一個尚未使用的數，選完後再撤銷。','def permutations(path, used):\n    if len(path) == len(nums):\n        print(path[:])\n        return\n    for i in range(len(nums)):\n        if used[i]:\n            continue\n        used[i] = True\n        path.append(nums[i])\n        permutations(path, used)\n        path.pop()\n        used[i] = False','used[i] 防止同一個數在同一條路徑重複使用。回溯時要同時還原 path 與 used。','常見錯誤：只 pop 沒有把 used 還原，或把 used 寫成所有分支共用而未初始化。'],
 ['第 19 章 G｜迷宮：回溯與邊界','迷宮每一步可走上下左右。走進一格就標記，走不通時退回上一格並取消標記，才能嘗試其他方向。','def search(r, c):\n    if not (0 <= r < R and 0 <= c < C): return False\n    if grid[r][c] == "#" or visited[r][c]: return False\n    if (r, c) == target: return True\n    visited[r][c] = True\n    for dr, dc in [(-1,0),(1,0),(0,-1),(0,1)]:\n        if search(r + dr, c + dc): return True\n    visited[r][c] = False\n    return False','先檢查越界、牆壁與走過的格子，再判斷是否到達終點。最後的 visited[r][c] = False 是回溯。','若題目只問能不能到達，回溯可行；若要最少步數，通常改用 BFS。'],
 ['第 19 章 H｜N 皇后與剪枝','N 皇后要讓每一列放一個皇后，且不能同欄、同左斜線、同右斜線。剪枝能在不可能時提早停止。','def place(row):\n    if row == n:\n        answer += 1\n        return\n    for col in range(n):\n        if col in columns or row-col in diag1 or row+col in diag2:\n            continue\n        columns.add(col); diag1.add(row-col); diag2.add(row+col)\n        place(row + 1)\n        columns.remove(col); diag1.remove(row-col); diag2.remove(row+col)','row-col 與 row+col 分別代表兩種斜線。先檢查限制再遞迴，能大幅減少不必要的分支。','先解 n=1、n=2、n=4，觀察哪些位置一開始就不能放；剪枝不是作弊，而是把不可能的答案提早排除。']
);

// AP325 延伸課程的細部課節：將每個大主題拆成可逐步閱讀與練習的內容。
window.APCS_TUTORIAL[3].chapters.push(
 ['遞迴課節 A｜如何畫出呼叫過程','以 factorial(3) 為例：程式先算 3 * factorial(2)，再等待 factorial(2) 的答案；每一層都暫停，直到最底層回傳。','def factorial(n):\n    if n == 0:\n        return 1\n    answer = n * factorial(n - 1)\n    return answer\n\nprint(factorial(3))','手算順序：factorial(3) → factorial(2) → factorial(1) → factorial(0)。回傳順序：1 → 1 → 2 → 6。這種「先往下，再往上合併」就是遞迴。','若沒有 n == 0 的停止條件，或下一次仍傳入同樣大小的 n，就會無限遞迴。'],
 ['遞迴課節 B｜回溯與選擇','回溯是遞迴的延伸：先做一個選擇，往下探索；如果走不通，就撤銷選擇，改試另一條路。','def choose(i, path):\n    if i == 3:\n        print(path)\n        return\n    path.append(0)\n    choose(i + 1, path)\n    path.pop()\n    path.append(1)\n    choose(i + 1, path)\n    path.pop()','path.append 是做選擇，path.pop 是撤銷選擇。每次遞迴都要想清楚「目前走到哪裡」和「還有哪些選擇」。','常見題型：排列、組合、子集合、迷宮。先寫小 n，確認每個答案只出現一次。'],
 ['排序課節 A｜選擇、插入與合併','排序的目的不只是把數字排好，而是讓後續查找、配對、貪心或二分搜尋變容易。','a = [5, 2, 4, 1]\na.sort()\nprint(a)\n\n# 依照第二欄排序\npairs = [("A", 3), ("B", 1)]\npairs.sort(key=lambda x: x[1])','穩定排序會保留相同鍵值的原順序。看到 tuple 時，可以用 key 指定真正要比較的欄位。','不要只記得 sort；要先確認排序後是否仍需要原本順序，以及排序的複雜度能不能接受。'],
 ['排序課節 B｜排序後的二分搜尋','排序後可以用二分搜尋找某個值、第一個大於等於 x 的位置，或猜答案並檢查答案是否可行。','def lower_bound(a, x):\n    l, r = 0, len(a)\n    while l < r:\n        m = (l + r) // 2\n        if a[m] < x:\n            l = m + 1\n        else:\n            r = m\n    return l','這裡使用半開區間 [l, r)，每次都保持答案在區間內；迴圈結束時 l 就是第一個不小於 x 的位置。','二分答案時要找單調性：答案越大，條件是否會從 True 變 False，或從 False 變 True。'],
 ['佇列課節｜BFS 的逐層擴散','BFS 像水波從起點一層一層擴散。無權圖中，第一次到達某點時，走的步數一定最少。','from collections import deque\ndist = [-1] * n\ndist[start] = 0\nq = deque([start])\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)','dist 同時扮演 visited 與距離記錄。先進入 queue 的節點距離較小，因此能保證最短步數。','若每條邊有不同代價，普通 BFS 不再保證最佳，要改用 0-1 BFS 或 Dijkstra。'],
 ['堆疊課節｜括號與單調堆疊','堆疊適合「最近加入的資料先處理」：括號配對、撤銷操作、深度優先搜尋都符合這個特性。','stack = []\nfor ch in input():\n    if ch == "(":\n        stack.append(ch)\n    elif ch == ")":\n        if not stack:\n            print("不合法")\n            break\n        stack.pop()','單調堆疊則維持資料遞增或遞減，常用來找每個元素右邊第一個更大值。','遇到括號題要檢查「關閉時是否有對應的開啟」以及最後 stack 是否為空。'],
 ['貪心課節｜如何判斷能不能貪心','貪心不是「每次隨便選最大的」；必須證明局部選擇可以被放進某個最佳解，且不會讓剩下的問題變壞。','activities = sorted([(1, 3), (2, 4), (3, 5)], key=lambda x: x[1])\nlast = -1\nanswer = []\nfor start, end in activities:\n    if start >= last:\n        answer.append((start, end))\n        last = end','活動選擇題選結束時間最早者，因為它留下最多後續空間。這是「交換論證」的常見證明想法。','若無法用交換或局部最佳證明，就不要假設貪心正確；用 DP 或暴力小測資驗證。'],
 ['掃描線課節｜把區間變成事件','區間 [l, r] 可轉成開始事件與結束事件。依時間排序後掃描，就能計算同時進行數量或重疊範圍。','events = [(l, 1) for l, r in intervals]\nevents += [(r, -1) for l, r in intervals]\nactive = best = 0\nfor t, change in sorted(events):\n    active += change\n    best = max(best, active)','同一時間的開始與結束誰先處理，要依題目定義決定；這是區間題最容易漏掉的邊界。','先畫時間軸，再決定端點是包含還是不包含。'],
 ['分治課節｜合併排序的每一層','合併排序把串列切成左右兩半，分別排序，再用兩個指標合併。每層總共處理 n 個元素，共有約 log n 層。','def merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i]); i += 1\n        else:\n            result.append(right[j]); j += 1\n    return result + left[i:] + right[j:]','切半是分，遞迴排序是治，兩個有序串列合併是合。總複雜度 O(n log n)。','合併時不要漏掉其中一邊剩下的元素；用 [1,3] 與 [2,4,5] 手算檢查。'],
 ['分治課節｜逆序對','若 i < j 但 a[i] > a[j]，稱為一個逆序對。合併兩半時，右半元素較小，就能一次計算左半剩餘元素數量。','def merge_count(left, right):\n    # 合併時遇到 right[j] 較小，\n    # 左邊剩下的元素都會形成逆序對\n    pass','這是分治「順便統計答案」的例子。重點不是排序本身，而是利用兩邊已排序的資訊，避免逐組比較。','先用暴力 O(n²) 寫出小版本，再用合併排序優化並拿小測資比對。'],
 ['DP 課節｜從暴力到記憶化','如果遞迴重複計算相同狀態，就把狀態答案記起來。這叫記憶化；把狀態按順序填表則叫迭代 DP。','memo = {}\ndef ways(n):\n    if n <= 1: return 1\n    if n not in memo:\n        memo[n] = ways(n - 1) + ways(n - 2)\n    return memo[n]','暴力遞迴可能有指數時間；記憶化後每個 n 只算一次，時間降為 O(n)。','狀態的「唯一描述」很重要；若同一個狀況用不同方式表示，就無法有效共享答案。'],
 ['DP 課節｜背包與狀態轉移','背包題要決定每件物品選或不選。dp[w] 可以表示容量 w 能得到的最大價值。','dp = [0] * (capacity + 1)\nfor weight, value in items:\n    for w in range(capacity, weight - 1, -1):\n        dp[w] = max(dp[w], dp[w - weight] + value)','0/1 背包容量要倒著走，避免同一件物品在同一輪被重複使用；完全背包常改成正著走。','先寫清楚 dp[w] 的中文定義，再確認迴圈方向是否符合「每件只能用一次」。'],
 ['圖論課節｜連通區塊與拓樸排序','DFS/BFS 可以找出互相到達的區塊；若有方向且要安排先後順序，可用入度與 queue 做拓樸排序。','indegree = [0] * n\nfor u in range(n):\n    for v in graph[u]:\n        indegree[v] += 1\nq = deque(i for i in range(n) if indegree[i] == 0)','拓樸排序每次取沒有前置工作的節點；若最後取出的數量少於 n，代表圖中有環。','有向圖的邊方向不能忽略；先確認題目關係是「誰指向誰」。'],
 ['圖論課節｜Dijkstra 最短路徑','當邊權重非負時，每次從尚未確定的節點中取目前距離最小者，並嘗試更新鄰居。','import heapq\ndist = [float("inf")] * n\ndist[start] = 0\npq = [(0, start)]\nwhile pq:\n    d, u = heapq.heappop(pq)\n    if d != dist[u]: continue\n    for v, w in graph[u]:\n        if d + w < dist[v]:\n            dist[v] = d + w\n            heapq.heappush(pq, (dist[v], v))','heapq 裡可能有舊距離，所以取出時要檢查 d 是否仍等於 dist[u]。每條邊被有效更新有限次，複雜度約 O((V+E)logV)。','有負權重時不能直接使用 Dijkstra；先檢查題目限制。'],
 ['樹論課節｜樹的深度與子樹大小','選一個根後，每個節點有父親與孩子。DFS 回來時，孩子的資訊已經完成，適合計算子樹大小、深度與高度。','def dfs(u, parent, depth):\n    dep[u] = depth\n    size[u] = 1\n    for v in tree[u]:\n        if v == parent: continue\n        dfs(v, u, depth + 1)\n        size[u] += size[v]','先向下傳 depth，再向上合併 size；這是樹上 DP 最基本的方向。','樹沒有固定的根，題目沒指定時要自己選根並保持 parent 不回走。'],
 ['樹論課節｜樹上路徑的拆解','兩個節點的路徑可以透過共同祖先理解。初學可先用父節點與深度把兩點拉到同一層，再同步往上走。','while depth[a] > depth[b]:\n    a = parent[a]\nwhile depth[b] > depth[a]:\n    b = parent[b]\nwhile a != b:\n    a = parent[a]\n    b = parent[b]','這個方法能幫助理解 LCA（最低共同祖先）；資料量更大時再學倍增法。','先在小樹上畫出父子關係，確認每次跳躍後距離如何改變。']
);

window.APCS_TUTORIAL[3].chapters.push(
 ['第 20 章 A｜排序前先理解規則','排序前先說清楚比較規則：先比哪個欄位？相同時再比什麼？升冪還是降冪？','students = [("小安", 80), ("小美", 95), ("小華", 80)]\nstudents.sort(key=lambda x: (-x[1], x[0]))\nprint(students)','先依分數由大到小，再依姓名由小到大。排序通常是 O(n log n)。','不要只記 sort；要確認排序後的資料是否仍需要原本順序。'],
 ['第 20 章 B｜二分搜尋的範圍','二分搜尋每次把不可能的半邊丟掉。核心是不變條件：答案一直留在目前範圍內。','def find(a, x):\n    left, right = 0, len(a) - 1\n    while left <= right:\n        mid = (left + right) // 2\n        if a[mid] == x: return mid\n        if a[mid] < x: left = mid + 1\n        else: right = mid - 1\n    return -1','用 [1,3,5,7,9] 找 7，依序檢查 5、7；每次範圍約縮小一半，複雜度 O(log n)。','一定要測試找不到、第一個、最後一個與空資料。'],
 ['第 20 章 C｜二分答案','有些題目是猜答案，不是從資料找答案。只要「可行」具有單調性，就能二分。','def possible(x):\n    return x * x >= target\nleft, right = 0, target\nwhile left < right:\n    mid = (left + right) // 2\n    if possible(mid): right = mid\n    else: left = mid + 1','先畫出候選答案的 False/True 序列，確認只會由 False 變 True。','若可行性不單調，二分答案一定不可靠。'],
 ['第 21 章 A｜佇列與 BFS','佇列先進先出，所以 BFS 會按照距離一層一層探索；無權圖第一次到達就是最短距離。','from collections import deque\ndist = [-1] * n\ndist[start] = 0\nq = deque([start])\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if dist[v] == -1:\n            dist[v] = dist[u] + 1\n            q.append(v)','dist 同時記錄走過與距離，複雜度 O(V+E)。','不要用 list.pop(0)，請用 deque.popleft()。'],
 ['第 21 章 B｜堆疊與 DFS','堆疊後進先出；DFS 可以用遞迴或 stack，適合找連通區域與走訪所有節點。','def dfs(u):\n    visited[u] = True\n    for v in graph[u]:\n        if not visited[v]:\n            dfs(v)','進入節點立刻標記，否則遇到環會無限走。','資料很深時遞迴可能超限，可改用明確 stack。'],
 ['第 21 章 C｜優先佇列','優先佇列每次取出優先權最高的項目；Python heapq 預設取最小值。','import heapq\nh = []\nfor x in [5, 1, 3]: heapq.heappush(h, x)\nwhile h: print(heapq.heappop(h))','push/pop 是 O(log n)，常用於 Dijkstra 與每次取最小值的問題。','不要直接修改 heap 內部資料；使用 heappush 與 heappop。'],
 ['第 22 章 A｜貪心與正確性','貪心每一步選目前最好的選擇，但必須證明這個選擇不會破壞最佳解。','activities = sorted(intervals, key=lambda x: x[1])\nlast = -1\nfor start, end in activities:\n    if start >= last:\n        choose(start, end)\n        last = end','活動選擇選結束最早者，因為留下最多後續空間；這可以用交換論證證明。','看到貪心先寫「為什麼這個選擇安全」，不能只靠直覺。'],
 ['第 22 章 B｜掃描線','把區間轉成開始與結束事件，依時間排序後維護目前狀態。','events = []\nfor l, r in intervals:\n    events += [(l, 1), (r, -1)]\nactive = 0\nfor time, change in sorted(events):\n    active += change','掃描線把整段區間轉成事件；端點是否包含要依題目定義處理。','兩個事件同時發生時的順序，常是區間題的關鍵。'],
 ['第 23 章 A｜分治三步驟','分治就是分割、解決、合併。大問題切成同類小問題，解完後組合。','def solve(a):\n    if len(a) <= 1: return a\n    mid = len(a) // 2\n    return combine(solve(a[:mid]), solve(a[mid:]))','寫之前先確認子問題變小、停止條件存在、合併不漏資料。','畫出切割樹，逐層計算工作量。'],
 ['第 23 章 B｜合併排序','兩個有序串列可用雙指標在線性時間合併；每層 O(n)，共有 O(log n) 層。','def merge(a, b):\n    result = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        if a[i] <= b[j]: result.append(a[i]); i += 1\n        else: result.append(b[j]); j += 1\n    return result + a[i:] + b[j:]','手算 [1,4] 與 [2,3]，最後記得接上剩餘尾端。','漏接尾端會讓答案少資料。'],
 ['第 24 章 A｜DP 三個問題','動態規劃先定義狀態，再找轉移，最後設定初始值。每個狀態都要能用一句中文說明。','dp = [0] * (n + 1)\ndp[0] = 1\nfor i in range(1, n + 1):\n    dp[i] = dp[i - 1]\n    if i >= 2: dp[i] += dp[i - 2]','先說 dp[i] 代表什麼，再問最後一步從哪裡來。','不要一開始背公式；先畫 n=3 的狀態。'],
 ['第 24 章 B｜記憶化與背包','遞迴若重複遇到相同狀態，就把答案記住。背包則把每件物品拆成選或不選。','dp = [0] * (capacity + 1)\nfor weight, value in items:\n    for w in range(capacity, weight - 1, -1):\n        dp[w] = max(dp[w], dp[w-weight] + value)','0/1 背包容量倒序，避免同一件物品被重複使用。','先寫二維 DP 理解，再壓成一維。']
);

// 將高級課程整理成固定的「章節 -> A/B/C 課節」結構，避免延伸資料互相混入。
{
 const all = window.APCS_TUTORIAL[3].chapters;
 const chapterTitles = {19:'第 19 章｜遞迴與回溯',20:'第 20 章｜排序與二分搜尋',21:'第 21 章｜佇列、堆疊與優先佇列',22:'第 22 章｜貪心與掃描線',23:'第 23 章｜分治演算法',24:'第 24 章｜動態規劃',25:'第 25 章｜基本圖論',26:'第 26 章｜樹上演算法'};
 const clean = [];
 for (const number of [19,20,21,22,23,24,25,26]) {
   let lessons;
   if (number === 25) lessons = all.filter(item => /^AP325 延伸 7｜|^圖論課節｜|^AP325 延伸 5｜基本圖論/.test(item[0]));
   else if (number === 26) lessons = all.filter(item => /^AP325 延伸 8｜|^樹論課節｜|^AP325 延伸 6｜樹/.test(item[0]));
   else lessons = all.filter(item => new RegExp(`^第\\s*${number}\\s*章\\s*[A-Z]｜`).test(item[0]));
   if (!lessons.length) continue;
   lessons.forEach((item, index) => {
     const copy = item.slice();
     const letter = String.fromCharCode(65 + index);
     copy[0] = `${chapterTitles[number]} ${letter}｜${copy[0].replace(/^第\\s*\\d+\\s*章\\s*[A-Z]｜?\\s*/, '').replace(/^第\\s*\\d+\\s*章\\s*｜?\\s*/, '')}`;
     clean.push(copy);
   });
 }
 window.APCS_TUTORIAL[3].chapters = clean;
}

