import type { TopicEasyGuide } from './types';

export const TOPIC_GUIDES_BATCH_4: Record<string, TopicEasyGuide> = {
  'hh-2': {
    topicId: 'hh-2',
    targetTrack: 'khtn',
    intuition15s:
      'Trong mọi tam giác $ABC$, $3$ trung điểm các cạnh ($M_a, M_b, M_c$), $3$ chân đường cao ($D, E, F$) và $3$ trung điểm đoạn nối đỉnh với trực tâm ($K_a, K_b, K_c$) — tổng cộng **9 điểm đặc biệt** — cùng nằm gọn trên một đường tròn duy nhất gọi là **Đường tròn 9 điểm Euler** có bán kính đúng bằng $\\frac{R}{2}$ và tâm $N_9$ là trung điểm $OH$! Còn $3$ điểm $O, G, H$ luôn thẳng hàng với $GH = 2GO$ (Đường thẳng Euler)!',
    whyFormulaWorks:
      'Gọi $M$ là trung điểm $BC$, $K$ là trung điểm $AH$. Từ hình bình hành đường kính $AA\'$ (bài `hh-1`) ta có $OM \\parallel AH$ và $OM = \\frac{1}{2}AH = AK = KH$, suy ra $OMKH$ là hình bình hành và $OK, MH$ cắt nhau tại trung điểm $N_9$ của $OH$! Đồng thời $KM$ là đường kính của đường tròn đi qua $D$ (vì $\\widehat{KDM} = 90^\\circ$) và các đoạn trung bình tạo thành 3 hình chữ nhật chung tâm $N_9$ đường kính $K_a M_a = K_b M_b = K_c M_c = R$, nên $9$ điểm cùng cách $N_9$ đúng $\\frac{R}{2}$!',
    triggers: [
      'Đề cho trực tâm $H$, tâm ngoại tiếp $O$, trọng tâm $G$ và trung điểm $M$ của $BC$ → nhớ ngay $AH = 2OM$ và $H, G, O$ thẳng hàng với $GH = 2GO$ (chứng minh trong 3 dòng bằng hai tam giác đồng dạng $\\triangle GHA \\sim \\triangle GOM$)!',
      'Đề hỏi chứng minh $4$ điểm gồm chân đường cao + trung điểm cạnh + trung điểm $AH$ đồng viên (ví dụ $D, E, M_a, K_a$) → chứng minh hình chữ nhật $K_b M_c M_b K_c$ hoặc góc vuông $\\widehat{K_a D M_a} = 90^\\circ$!',
    ],
    preconditions: [
      'Trong đề thi KHTN, không được mặc định gọi tên "Đường tròn 9 điểm Euler" để suy thẳng $D, E, F, M_a$ đồng viên mà chưa chứng minh ngắn gọn $3 - 4$ dòng bằng đường trung bình và góc vuông!',
      'Chú ý trường hợp tam giác cân/đều: khi $\\triangle ABC$ đều thì $O \\equiv G \\equiv H \\equiv N_9$ trùng làm một điểm.',
    ],
    falseTriggers: [
      {
        cue: 'Nhầm vị trí $N_9$ (tâm đường tròn 9 điểm Euler) với trọng tâm $G$ trên đường thẳng Euler',
        whyTrap: 'Trên đoạn $OH$, thứ tự từ $O$ đến $H$ là $O - G - N_9 - H$ với $OG = \\frac{1}{3}OH$, $ON_9 = \\frac{1}{2}OH$ ($N_9$ là trung điểm $OH$, khác $G$)!',
        doInstead: 'Nhớ tỉ lệ chuẩn theo $OH$: $OG : GN_9 : N_9 H = 2 : 1 : 3$ (hay $GH = 2GO$ và $N_9 O = N_9 H$).',
      },
    ],
    keyLemmas: [
      '\\text{Đường thẳng Euler: } H, G, O \\text{ thẳng hàng và } GH = 2GO \\quad (\\text{từ } AH \\parallel OM,\\; AH = 2OM)',
      '\\text{Đường tròn Euler } (N_9; \\frac{R}{2}): \\text{ đi qua } M_a, M_b, M_c, D, E, F, K_a, K_b, K_c \\text{ với } N_9 \\text{ là trung điểm } OH',
    ],
    workedExample: {
      title: 'Chứng minh Đường thẳng Euler (H, G, O thẳng hàng) & bán kính R/2',
      problem:
        'Cho tam giác nhọn $ABC$ nội tiếp $(O; R)$ có trực tâm $H$, trọng tâm $G$, $M$ là trung điểm $BC$, $K$ là trung điểm $AH$. Chứng minh: (a) $H, G, O$ thẳng hàng và $GH = 2GO$; (b) Trung điểm $N$ của $OH$ cách đều $M, K, D$ một khoảng bằng $\\frac{R}{2}$ (với $D$ là chân đường cao từ $A$).',
      steps: [
        {
          expr: '\\text{Từ mô hình đường kính } AA\': \\; AH \\parallel OM \\text{ và } AH = 2OM',
          why: 'Gọi lại kết quả cốt lõi từ hình bình hành $BHCA\'$ ($OM$ là đường trung bình $\\triangle AHA\'$).',
        },
        {
          expr: '\\text{Gọi } G\' = HO \\cap AM. \\text{ Do } AH \\parallel OM \\Rightarrow \\frac{G\'A}{G\'M} = \\frac{G\'H}{G\'O} = \\frac{AH}{OM} = 2 \\Rightarrow G\' \\equiv G',
          why: 'Áp dụng định lý Thales cho $AH \\parallel OM$: điểm $G\'$ chia trung tuyến $AM$ theo tỉ số $2 : 1$ nên $G\'$ chính là trọng tâm $G$! Suy ra $H, G, O$ thẳng hàng và $GH = 2GO$.',
        },
        {
          expr: 'KH = \\frac{1}{2}AH = OM \\text{ và } KH \\parallel OM \\Rightarrow KMO H \\text{ (thứ tự } OMKH\\text{) là hình bình hành} \\Rightarrow N \\text{ là trung điểm } KM',
          why: 'Hai đường chéo $OH$ và $KM$ của hình bình hành $OMKH$ cắt nhau tại trung điểm $N$ của mỗi đường.',
        },
        {
          expr: 'AK = OM \\text{ và } AK \\parallel OM \\Rightarrow AOMK \\text{ là hình bình hành} \\Rightarrow KM = OA = R. \\text{ Lại có } \\widehat{KDM} = 90^\\circ \\Rightarrow NK = NM = ND = \\frac{KM}{2} = \\frac{R}{2}',
          why: 'Trong tam giác vuông $KDM$ có trung tuyến ứng với cạnh huyền $KM = R$ bằng đúng $\\frac{R}{2}$, khóa trọn cả $3$ điểm $K, M, D$ lên đường tròn $(N; R/2)$!',
        },
      ],
      finalCheck:
        'Làm hoàn toàn tương tự cho hai đỉnh $B, C$ sẽ thu đủ $9$ điểm cùng cách $N$ đúng bằng $\\frac{R}{2}$.',
    },
    rubricTraps: [
      'Gọi $G$ trước rồi dùng $GH = 2GO$ mà không chứng minh hai góc $\\widehat{HGA} = \\widehat{OGM}$ đối đỉnh (dùng cách gọi $G\' = HO \\cap AM$ như trên tránh được hoàn toàn lỗi đối đỉnh!).',
      'Nhầm thứ tự đỉnh hình bình hành $OMKH$ và $AOMK$.',
      'Quên nêu $\\widehat{KDM} = 90^\\circ$ khi chứng minh $ND = \\frac{KM}{2}$.',
    ],
    examScaling: {
      soHaNoi:
        'Chứng minh $H, G, O$ thẳng hàng đôi khi xuất hiện ở ý 3 Câu IV.2 đề thi thử quận khó.',
      chuyenKhtn:
        'Cấu hình trọng tâm của Câu 3a–3b Vòng 1 & Vòng 2 KHTN: thuộc làu $OMKH$ và $AOMK$ là giải cực nhanh các bài về tâm $O$, trực tâm $H$ và trung điểm.',
    },
    practiceHints: [
      {
        problem:
          'Cho $\\triangle ABC$ nhọn nội tiếp $(O; R)$ có trực tâm $H$, $M_a, M_b, M_c$ là trung điểm $BC, CA, AB$. Chứng minh bán kính đường tròn ngoại tiếp $\\triangle M_a M_b M_c$ bằng $\\frac{R}{2}$.',
        hint1: 'Chứng minh $\\triangle M_a M_b M_c \\sim \\triangle ABC$ theo tỉ số đồng dạng $\\frac{1}{2}$ (dùng đường trung bình).',
        hint2: 'Tỉ số bán kính đường tròn ngoại tiếp của hai tam giác đồng dạng bằng đúng tỉ số đồng dạng!',
        solution:
          'Vì $M_a M_b, M_b M_c, M_c M_a$ là các đường trung bình của $\\triangle ABC$ nên $M_a M_b = \\frac{1}{2}AB$, $M_b M_c = \\frac{1}{2}BC$, $M_c M_a = \\frac{1}{2}CA$. Suy ra $\\triangle M_a M_b M_c \\sim \\triangle ABC$ (c.c.c) với tỉ số $k = \\frac{1}{2}$. Do đó bán kính đường tròn ngoại tiếp $\\triangle M_a M_b M_c$ bằng $\\frac{1}{2}R$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'tu-giac-noi-tiep',
      label: 'Thực hành đường tròn ngoại tiếp trong Lab Đường tròn',
    },
  },

  'hh-3': {
    topicId: 'hh-3',
    targetTrack: 'khtn',
    intuition15s:
      'Phương tích là phép biến hình học thành đại số cực kỳ sạch: từ một điểm $M$ bất kỳ kẻ $2$ cát tuyến $MAB$ và $MCD$ cắt đường tròn $(O)$, tích $MA \\cdot MB$ LUÔN không đổi và bằng đúng $MC \\cdot MD = |MO^2 - R^2|$ (và bằng $MT^2$ nếu $MT$ là tiếp tuyến)! Đảo lại, chỉ cần chứng minh được $MA \\cdot MB = MC \\cdot MD$ là bạn lập tức kết luận $A, B, C, D$ ĐỒNG VIÊN mà chẳng cần săn góc!',
    whyFormulaWorks:
      'Xét $\\triangle MAC$ và $\\triangle MDB$: chung góc tại $M$ và có $\\widehat{MAC} = \\widehat{MDB}$ (cùng chắn cung $BC$ nếu $M$ trong $(O)$ hoặc góc ngoài bằng góc đối trong nếu $M$ ngoài $(O)$). Do đó $\\triangle MAC \\sim \\triangle MDB$ (g.g) $\\Rightarrow MA \\cdot MB = MC \\cdot MD$. Khi cát tuyến đi qua tâm $O$ cắt $(O)$ tại $P, Q$ thì $MP \\cdot MQ = |MO - R|\\cdot(MO + R) = |MO^2 - R^2|$.',
    triggers: [
      'Đề cho hai tiếp tuyến $MA, MB$ của $(O)$ ($H = MO \\cap AB$) và cát tuyến $MCD$ → gọi ngay chuỗi đẳng thức vàng $MA^2 = MH \\cdot MO = MC \\cdot MD \\Rightarrow$ tứ giác $CHOD$ nội tiếp!',
      'Đề yêu cầu chứng minh $4$ điểm $A, B, C, D$ nội tiếp mà góc khó tính nhưng lại có sẵn giao điểm $M = AB \\cap CD$ → chuyển sang chứng minh $MA \\cdot MB = MC \\cdot MD$ (Phương tích đảo)!',
      'Đề yêu cầu chứng minh $MA$ là tiếp tuyến của đường tròn $(ABC)$ → chứng minh $MA^2 = MB \\cdot MC$!',
    ],
    preconditions: [
      'Trong Phương tích đảo (từ $MA \\cdot MB = MC \\cdot MD$ suy ra $A, B, C, D$ đồng viên), BẮT BUỘC phải chỉ rõ vị trí điểm $M$: hoặc $M$ nằm NGOÀI cả hai đoạn $AB, CD$, hoặc $M$ nằm TRONG cả hai đoạn $AB, CD$ (nếu $M$ nằm trong đoạn này nhưng ngoài đoạn kia thì $4$ điểm KHÔNG đồng viên!).',
    ],
    falseTriggers: [
      {
        cue: 'Có $MA \\cdot MB = MC \\cdot MD$ nhưng $M$ nằm trên đoạn $AB$ còn $M$ lại nằm ngoài đoạn $CD$ rồi kết luận $A, B, C, D$ đồng viên',
        whyTrap: 'Sai dấu phương tích đại số! Hai tia phải cùng hướng (cả hai cùng ở ngoài hoặc cả hai cùng ở trong đoạn).',
        doInstead: 'Kiểm tra trực tiếp trên hình xem $\\triangle MAC \\sim \\triangle MDB$ cho cặp góc cùng phía hay đối diện trước khi kết luận nội tiếp.',
      },
    ],
    keyLemmas: [
      'MA \\cdot MB = MC \\cdot MD = MT^2 = MO^2 - R^2 \\quad (M \\text{ ngoài } (O))',
      'MA \\cdot MB = MC \\cdot MD = R^2 - MO^2 \\quad (M \\text{ trong } (O))',
      '\\text{Tứ giác } CHOD \\text{ nội tiếp} \\Leftrightarrow MH \\cdot MO = MC \\cdot MD \\quad (H = MO \\cap AB)',
    ],
    workedExample: {
      title: 'Tứ giác CHOD nội tiếp & phân giác góc CHD (KHTN Vòng 2)',
      problem:
        'Từ $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ và cát tuyến $MCD$ ($C$ nằm giữa $M, D$). Gọi $H = MO \\cap AB$. Chứng minh $CHOD$ nội tiếp và $MO$ là tia phân giác ngoài của $\\widehat{CHD}$ (tức $HA$ là phân giác $\\widehat{CHD}$).',
      steps: [
        {
          expr: 'MA^2 = MC \\cdot MD \\text{ (từ } \\triangle MAC \\sim \\triangle MDA\\text{)} \\quad \\text{và} \\quad MA^2 = MH \\cdot MO \\text{ (hệ thức lượng } \\triangle MAO \\text{ vuông tại } A\\text{)}',
          why: 'Nối hai biểu thức phương tích và hệ thức lượng qua cầu trung gian $MA^2$.',
        },
        {
          expr: 'MH \\cdot MO = MC \\cdot MD \\Rightarrow \\frac{MH}{MD} = \\frac{MC}{MO}. \\text{ Kết hợp } \\widehat{CMH} \\text{ chung} \\Rightarrow \\triangle MHC \\sim \\triangle MDO \\; (\\text{c.g.c})',
          why: 'Thu cặp tam giác đồng dạng để chuyển sang góc bằng nhau.',
        },
        {
          expr: '\\Rightarrow \\widehat{MHC} = \\widehat{MDO} \\Rightarrow \\text{tứ giác } CHOD \\text{ nội tiếp (góc ngoài tại } H \\text{ bằng góc đối trong tại } D\\text{)}',
          why: 'Khóa trọn ý tứ giác $CHOD$ nội tiếp không cần dùng góc vuông.',
        },
        {
          expr: '\\text{Trong } (CHOD): \\; \\widehat{DHO} = \\widehat{DCO} = \\widehat{ODC} \\; (\\text{do } OC = OD) = \\widehat{MHC} \\Rightarrow 90^\\circ - \\widehat{DHO} = 90^\\circ - \\widehat{MHC} \\Rightarrow \\widehat{DHA} = \\widehat{CHA}',
          why: 'Khai thác tam giác cân $OCD$ và $HA \\perp MO$ để suy ra $HA$ là tia phân giác trong của $\\widehat{CHD}$ (từ đó $MO$ là phân giác ngoài)!',
        },
      ],
      finalCheck:
        'Đây là bổ đề xương sống dẫn thẳng sang hàng điểm điều hòa $(M, K, C, D) = -1$ trong bài `hh-4`!',
    },
    rubricTraps: [
      'Dùng định lý phương tích đảo quên kiểm tra vị trí của $M$ trên hai đường thẳng $AB, CD$.',
      'Quên chứng minh $MO \\perp AB$ tại $H$ trước khi dùng hệ thức lượng $MA^2 = MH \\cdot MO$ (-0,25đ).',
      'Nhầm $\\widehat{MHC}$ là góc trong thay vì góc ngoài của tứ giác $CHOD$.',
    ],
    examScaling: {
      soHaNoi:
        'Tứ giác $CHOD$ nội tiếp là ý 3 phân loại đỉnh cao cực hay xuất hiện trong đề thi thử Sở HN.',
      chuyenKhtn:
        'Xuất hiện như cơm bữa trong Câu 3a–3b Vòng 2 KHTN và là bệ phóng cho Trục đẳng phương & Hàng điểm điều hòa.',
    },
    practiceHints: [
      {
        problem:
          'Từ kết quả $HA$ là phân giác $\\widehat{CHD}$ ở trên, gọi $K = AB \\cap CD$. Chứng minh $\\frac{KC}{KD} = \\frac{MC}{MD}$.',
        hint1: 'Vì $HK \\perp HM$, trong $\\triangle HCD$ ta có $HK$ là phân giác trong và $HM$ là phân giác ngoài của góc $\\widehat{CHD}$.',
        hint2: 'Áp dụng định lý đường phân giác trong và ngoài trong $\\triangle HCD$ cho cùng tỉ số $\\frac{HC}{HD}$!',
        solution:
          'Trong $\\triangle HCD$, vì $HK$ là đường phân giác trong của $\\widehat{CHD}$ nên $\\frac{KC}{KD} = \\frac{HC}{HD}$. Lại có $HM \\perp HK$ nên $HM$ là đường phân giác ngoài của $\\widehat{CHD}$, suy ra $\\frac{MC}{MD} = \\frac{HC}{HD}$. Từ đó suy ra $\\frac{KC}{KD} = \\frac{MC}{MD}$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'hai-tiep-tuyen-khtn',
      label: 'Kéo M thử nghiệm MA² = MC·MD trong Lab Đường tròn',
    },
  },

  'hh-4': {
    topicId: 'hh-4',
    targetTrack: 'khtn',
    intuition15s:
      'Bốn điểm thẳng hàng $(A, B; C, D)$ lập thành **hàng điểm điều hòa** khi $\\frac{CA}{CB} = \\frac{DA}{DB}$ (như chân phân giác trong và ngoài). Từ điểm $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ thì đường đối cực $AB$ cắt mọi cát tuyến $MCD$ tại $K$ tạo hàng điều hòa $(C, D; K, M)$.',
    whyFormulaWorks:
      'Trong chương trình THCS, ta không cần dùng kiến thức đại học về cực–đối cực mà chỉ cần $3$ công cụ lớp 8–9 là đủ toàn bộ sức mạnh: (1) Định lý phân giác trong & ngoài ($\\frac{CA}{CB} = \\frac{DA}{DB}$); (2) Hệ thức Newton ($IA^2 = IC \\cdot ID$ với $I$ là trung điểm $AB$) và Hệ thức Maclaurin ($\\overline{CA}\\cdot\\overline{CB} = \\overline{CD}\\cdot\\overline{CI}$ với $I$ là trung điểm $AB$); (3) Định lý Menelaus + Ceva tự động sinh hàng điều hòa!',
    triggers: [
      'Thấy hai tiếp tuyến $MA, MB$ của $(O)$ và cát tuyến $MCD$ cắt $AB$ tại $K$ → gọi ngay tỉ số điều hòa $\\frac{KC}{KD} = \\frac{MC}{MD}$ (đã chứng minh siêu gọn bằng phân giác trong/ngoài $\\widehat{CHD}$ ở bài `hh-3`)!',
      'Thấy tứ giác toàn phần (tam giác $ABC$ có 3 đường đồng quy $AD, BE, CF$ tại $P$, $EF$ cắt $BC$ tại $Q$) → gọi ngay Menelaus + Ceva để thu $\\frac{DB}{DC} = \\frac{QB}{QC}$!',
      'Thấy bài yêu cầu chứng minh đi qua điểm cố định hoặc đồng quy từ mô hình hai tiếp tuyến + cát tuyến → chuyển sang hệ thức Newton $IC^2 = IK \\cdot IM$ (với $I$ là trung điểm $CD$)!',
    ],
    preconditions: [
      'Trong phòng thi vào 10 KHTN, TUYỆT ĐỐI không viết tắt ký hiệu $(A, B, C, D) = -1$ hay "theo tính chất đường đối cực" mà không chứng minh sơ cấp bằng phân giác / Menelaus–Ceva / tam giác đồng dạng!',
      'Chú ý phân biệt chính xác cặp điểm nào chia trong, cặp nào chia ngoài: $\\frac{KC}{KD} = \\frac{MC}{MD}$ nghĩa là $(C, D)$ một cặp và $(K, M)$ một cặp (trung điểm $I$ của $CD$ cho $IC^2 = IK \\cdot IM$, KHÔNG phải trung điểm $KM$!).',
    ],
    falseTriggers: [
      {
        cue: 'Ghi nhầm hệ thức Newton cho hàng điều hòa $\\frac{KC}{KD} = \\frac{MC}{MD}$ thành $IK^2 = IC \\cdot ID$ với $I$ là trung điểm $CD$',
        whyTrap: 'Cạnh được lấy trung điểm $I$ thì độ dài bình phương phải là $IC^2$ ($= ID^2$), còn tích hai khoảng cách là tới cặp còn lại $IK \\cdot IM$!',
        doInstead: 'Nhớ mẹo kiểm tra nhanh: nếu $I$ là trung điểm $CD$, chứng minh lại $2$ dòng từ $\\frac{IC + IK}{IC - IK} = \\frac{IM + IC}{IM - IC} \\Leftrightarrow IC^2 = IK \\cdot IM$!',
      },
    ],
    keyLemmas: [
      '\\text{Hàng điều hòa: } \\frac{CA}{CB} = \\frac{DA}{DB} \\; (C \\text{ trong } AB,\\; D \\text{ ngoài } AB)',
      '\\text{Hệ thức Newton (} I \\text{ trung điểm } AB\\text{): } IA^2 = IC \\cdot ID',
      '\\text{Hệ thức Descartes: } \\frac{2}{AB} = \\frac{1}{AC} + \\frac{1}{AD} \\quad (\\text{khi } A, C, B, D \\text{ theo thứ tự trên tia } Ax)',
    ],
    workedExample: {
      title: 'Chứng minh sơ cấp Hệ thức Newton & Ứng dụng hai tiếp tuyến (KHTN Vòng 2)',
      problem:
        'Trên đường thẳng cho $4$ điểm theo thứ tự $M, C, K, D$ thỏa mãn $\\frac{KC}{KD} = \\frac{MC}{MD}$. Gọi $I$ là trung điểm $CD$. Chứng minh $IC^2 = IK \\cdot IM$.',
      steps: [
        {
          expr: '\\text{Đặt } IC = ID = r,\\; IK = x,\\; IM = y \\quad (\\text{với } 0 < x < r < y)',
          why: 'Chuyển toàn bộ $4$ đoạn thẳng về $3$ độ dài dương đo từ trung điểm $I$ để không bao giờ bị nhầm dấu độ dài đại số!',
        },
        {
          expr: 'KC = r - x,\\quad KD = r + x,\\quad MC = y - r,\\quad MD = y + r \\quad (\\text{nếu } K \\text{ nằm giữa } C, I\\text{; nếu } K \\text{ giữa } I, D \\text{ thì đổi dấu } x)',
          why: 'Biểu diễn từng đoạn thẳng bằng $r, x, y$ theo đúng thứ tự hình học $M - C - K - I - D$ (chú ý nếu $K$ nằm giữa $C$ và $I$ thì $KC = r - x, KD = r + x$).',
        },
        {
          expr: '\\frac{r - x}{r + x} = \\frac{y - r}{y + r} \\Leftrightarrow (r - x)(y + r) = (r + x)(y - r)',
          why: 'Thay vào tỉ số điều hòa và nhân chéo phá mẫu.',
        },
        {
          expr: 'ry + r^2 - xy - rx = ry - r^2 + xy - rx \\Leftrightarrow 2r^2 = 2xy \\Leftrightarrow r^2 = xy \\Leftrightarrow IC^2 = IK \\cdot IM',
          why: 'Các hạng tử $ry$ và $-rx$ tự triệt tiêu sạch ở cả hai vế, để lại đúng hệ thức Newton $IC^2 = IK \\cdot IM$ chỉ trong 4 dòng sơ cấp $100\\%$!',
          warn: 'Để ý: vì $\\frac{KC}{KD} = \\frac{MC}{MD} < 1$ (do $MC < MD$) nên $KC < KD$, do đó $K$ CHẮC CHẮN nằm giữa $C$ và trung điểm $I$ — không hề phải chia thêm trường hợp!',
        },
      ],
      finalCheck:
        'Kiểm chứng bằng số: $M(0), C(2), K(3), D(6)$ có $KC/KD = 1/3$, $MC/MD = 2/6 = 1/3$. Trung điểm $I(4)$ cho $IC = 2, IK = 1, IM = 4 \\Rightarrow 2^2 = 1 \\cdot 4$ (khớp tuyệt đối!).',
    },
    rubricTraps: [
      'Ghi tắt "theo tính chất hàng điểm điều hòa / đường đối cực" mà không chứng minh sơ cấp trong bài thi vào 10 (-0,5đ).',
      'Không giải thích vì sao $K$ nằm giữa $C$ và $I$ khi viết $KC = IC - IK$.',
      'Nhầm lẫn điểm trung điểm $I$ của đoạn $CD$ với trung điểm đoạn $MK$.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trực tiếp ở Sở HN, nhưng tư duy tỉ số phân giác giúp giải nhanh các ý khó.',
      chuyenKhtn:
        'Chìa khóa vàng của Câu 3b–3c Vòng 2 KHTN: chỉ cần dựng được $1$ hàng điều hòa rồi chiếu qua chùm tia là chứng minh được ngay thẳng hàng, đồng quy, tiếp tuyến!',
    },
    practiceHints: [
      {
        problem:
          'Từ $M$ ngoài $(O)$ kẻ hai tiếp tuyến $MA, MB$ và cát tuyến $MCD$ cắt $AB$ tại $K$. Qua $C$ kẻ đường song song $MA$ cắt $AB$ tại $E$ và $BD$ tại $F$... Thử bài cốt lõi: từ $\\frac{KC}{KD} = \\frac{MC}{MD}$, chứng minh $\\frac{2}{MK} = \\frac{1}{MC} + \\frac{1}{MD}$.',
        hint1: 'Đặt $MC = a, MK = b, MD = c$ ($0 < a < b < c$), khi đó $KC = b - a$ và $KD = c - b$.',
        hint2: 'Thay vào $\\frac{b - a}{c - b} = \\frac{a}{c}$, nhân chéo rồi chia cả hai vế cho $abc$!',
        solution:
          'Đặt $MC = a, MK = b, MD = c$ ($0 < a < b < c$). Giả thiết $\\frac{b - a}{c - b} = \\frac{a}{c} \\Leftrightarrow bc - ac = ac - ab \\Leftrightarrow ab + bc = 2ac$. Chia cả hai vế cho $abc > 0$ thu ngay $\\frac{1}{c} + \\frac{1}{a} = \\frac{2}{b}$, tức $\\frac{1}{MC} + \\frac{1}{MD} = \\frac{2}{MK}$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'hai-tiep-tuyen-khtn',
      label: 'Quan sát mô hình hai tiếp tuyến & cát tuyến trong Lab Đường tròn',
    },
  },

  'hh-5': {
    topicId: 'hh-5',
    targetTrack: 'khtn',
    intuition15s:
      'Đường tròn nội tiếp $(I)$ tiếp xúc ba cạnh tại $D, E, F$ mang hai công cụ cốt lõi. Thứ nhất là độ dài đoạn tiếp tuyến theo nửa chu vi $p$: $AE = AF = p - a$, $BD = p - b$, $CD = p - c$; thứ hai là **bổ đề góc vuông $EF$**: phân giác $BI$ cắt $EF$ tại $K$ cho $\\widehat{BKC} = 90^\\circ$.',
    whyFormulaWorks:
      'Vì $AF = AE$, $BF = BD$, $CD = CE$, cộng cả $6$ đoạn bằng chu vi $2p$ nên $AE + (BD + DC) = p \\Rightarrow AE = p - a$. Đối với Bổ đề góc vuông $EF$: gọi $K = BI \\cap EF$. Ta có $\\widehat{AEF} = 90^\\circ - \\frac{A}{2}$ và $\\widehat{BIC} = 90^\\circ + \\frac{A}{2}$, tính góc suy ra $\\widehat{IKC} = \\widehat{IEC} = 90^\\circ$ (do tứ giác $KIEC$ nội tiếp vì $\\widehat{KIC} = \\widehat{KEC} = 90^\\circ - \\frac{A}{2}$)!',
    triggers: [
      'Đề cho đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$ và tính độ dài đoạn thẳng / chứng minh đẳng thức cạnh → thay ngay $AE = p - a, BD = p - b, CD = p - c$!',
      'Đề cho giao điểm $K$ của $BI$ (hoặc $CI$) với đường nối hai tiếp điểm $EF$ → gọi ngay **Bổ đề góc vuông $EF$**: $CK \\perp BI$ (tứ giác $KIEC$ nội tiếp)!',
      'Đề cho đường kính $DD\'$ của $(I)$, nối $AD\'$ cắt $BC$ tại $T$ → nhớ ngay $BT = CD$ (điểm tiếp xúc của đường tròn bàng tiếp)!',
    ],
    preconditions: [
      'Trong Bổ đề góc vuông $EF$ ($K = BI \\cap EF \\Rightarrow \\widehat{BKC} = 90^\\circ$), phải chứng minh đầy đủ tứ giác $KIEC$ nội tiếp bằng cách tính góc $\\widehat{KIC} = \\frac{B+C}{2} = 90^\\circ - \\frac{A}{2} = \\widehat{AEF}$ — chỉ tốn 5 dòng nhưng không được nhảy cóc!',
    ],
    falseTriggers: [
      {
        cue: 'Nhầm $AE = p - b$ thay vì $AE = p - a$',
        whyTrap: 'Hai tiếp điểm $E, F$ nằm trên hai cạnh xuất phát từ đỉnh $A$, nên đoạn $AE = AF$ phải bằng nửa chu vi TRỪ cạnh đối diện $a = BC$!',
        doInstead: 'Nhớ mẹo: "Đỉnh nào trừ cạnh đối đỉnh ấy" ($AE = AF = p - a$, $BD = BF = p - b$, $CD = CE = p - c$).',
      },
    ],
    keyLemmas: [
      'AE = AF = p - a,\\quad BD = BF = p - b,\\quad CD = CE = p - c \\quad \\left(p = \\frac{a+b+c}{2}\\right)',
      '\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}',
      '\\text{Bổ đề góc vuông } EF: \\quad K = BI \\cap EF \\Rightarrow \\widehat{BKC} = 90^\\circ \\text{ và } K, I, E, C \\text{ đồng viên}',
    ],
    workedExample: {
      title: 'Chứng minh Bổ đề góc vuông EF (K = BI ∩ EF ⇒ ∠BKC = 90°) (KHTN)',
      problem:
        'Cho tam giác $ABC$ có đường tròn nội tiếp $(I)$ tiếp xúc với $CA, AB$ lần lượt tại $E, F$. Gọi $K$ là giao điểm của tia $BI$ với đường thẳng $EF$. Chứng minh $\\widehat{BKC} = 90^\\circ$.',
      steps: [
        {
          expr: '\\widehat{BIC} = 180^\\circ - \\frac{\\widehat{B} + \\widehat{C}}{2} = 90^\\circ + \\frac{\\widehat{A}}{2} \\Rightarrow \\widehat{KIC} = 180^\\circ - \\widehat{BIC} = 90^\\circ - \\frac{\\widehat{A}}{2}',
          why: 'Tính góc ngoài $\\widehat{KIC}$ của $\\triangle BIC$ theo góc $\\widehat{A}$ (vì $B, I, K$ thẳng hàng).',
        },
        {
          expr: 'AE = AF \\Rightarrow \\triangle AEF \\text{ cân tại } A \\Rightarrow \\widehat{AEF} = \\frac{180^\\circ - \\widehat{A}}{2} = 90^\\circ - \\frac{\\widehat{A}}{2}',
          why: 'Tính góc $\\widehat{AEF}$ theo đúng cùng đại lượng $90^\\circ - \\frac{\\widehat{A}}{2}$ để làm lộ cặp góc bằng nhau!',
        },
        {
          expr: '\\widehat{KIC} = \\widehat{KEC} \\text{ (vì } \\widehat{KEC} = \\widehat{AEF} \\text{ đối đỉnh nếu } K \\text{ nằm ngoài } EF, \\text{ hoặc kề bù nếu } K \\text{ nằm trong } EF\\text{)} \\Rightarrow K, I, E, C \\text{ đồng viên}',
          why: 'Kiểm tra kỹ vị trí $K$: nếu $K$ trên đoạn $EF$ thì $\\widehat{KIC} + \\widehat{KEC} = (90^\\circ - \\frac{A}{2}) + (90^\\circ + \\frac{A}{2}) = 180^\\circ$; nếu $K$ ngoài đoạn $EF$ (phía $E$) thì $\\widehat{KIC} = \\widehat{KEC} = 90^\\circ - \\frac{A}{2}$. Cả hai trường hợp đều cho tứ giác $K, I, E, C$ nội tiếp!',
          warn: 'Nêu ngắn gọn cả hai vị trí $K$ trong/ngoài $EF$ (hoặc vẽ trường hợp $AB < AC$) để không bị bắt bẻ hình vẽ!',
        },
        {
          expr: '\\text{Vì } IE \\perp AC \\Rightarrow \\widehat{IEC} = 90^\\circ \\Rightarrow \\widehat{IKC} = 90^\\circ \\text{ (hoặc bù với } 90^\\circ \\text{ là } 90^\\circ\\text{)} \\Rightarrow \\widehat{BKC} = 90^\\circ',
          why: 'Trong đường tròn đi qua $4$ điểm $K, I, E, C$, đường kính là $IC$ nên $\\widehat{IKC} = 90^\\circ$, suy ra $CK \\perp BI$!',
        },
      ],
      finalCheck:
        'Hệ quả tức thì: nếu gọi $L = CI \\cap EF$ thì tương tự $\\widehat{BLC} = 90^\\circ$, suy ra $4$ điểm $B, L, K, C$ cùng thuộc đường tròn đường kính $BC$ — mở khóa hàng loạt câu 3b–3c KHTN!',
    },
    rubricTraps: [
      'Vẽ hình chỉ xét $K$ nằm trên đoạn $EF$ mà quên trường hợp $K$ nằm ngoài đoạn $EF$ (nếu $AB > AC$).',
      'Quên chứng minh $\\widehat{BIC} = 90^\\circ + \\frac{\\widehat{A}}{2}$ mà viết thẳng kết quả.',
      'Tính nhầm đoạn tiếp tuyến $AE = p - b$ thay vì $p - a$.',
    ],
    examScaling: {
      soHaNoi:
        'Công thức $AE = p - a$ và $\\widehat{BIC} = 90^\\circ + \\frac{A}{2}$ rất hay giúp tính nhanh trong bài đường tròn nội tiếp.',
      chuyenKhtn:
        'Bổ đề góc vuông $EF$ là một trong $5$ bổ đề vàng xuất hiện lặp lại nhiều nhất ở Câu 3 Vòng 1 & Vòng 2 KHTN!',
    },
    practiceHints: [
      {
        problem:
          'Cho $\\triangle ABC$ có $AB = 5, BC = 7, CA = 6$, đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Tính độ dài $AE, BD, CD$.',
        hint1: 'Tính nửa chu vi $p = \\frac{5 + 7 + 6}{2} = 9$.',
        hint2: 'Áp dụng $AE = p - BC$, $BD = p - CA$, $CD = p - AB$.',
        solution:
          'Nửa chu vi $p = \\frac{5 + 7 + 6}{2} = 9$. Ta có: $AE = AF = p - BC = 9 - 7 = 2$; $BD = BF = p - CA = 9 - 6 = 3$; $CD = CE = p - AB = 9 - 5 = 4$. Kiểm tra: $BD + CD = 3 + 4 = 7 = BC$ (đúng!).',
        level: 'Cận Chuyên',
      },
    ],
  },

  'hh-6': {
    topicId: 'hh-6',
    targetTrack: 'khtn',
    intuition15s:
      '**Định lý Đinh ba (Incenter–Excenter)** gắn với điểm giữa cung $M$ của cung $BC$ không chứa $A$ trên $(O)$. Điểm $M$ chính là tâm đường tròn đi qua bốn điểm $B, I, C, I_a$ ($MB = MC = MI = MI_a$), giúp chứng minh nhanh **Hệ thức Euler $OI^2 = R^2 - 2Rr$** chỉ bằng cộng góc.',
    whyFormulaWorks:
      'Vì $AM$ là phân giác $\\widehat{BAC}$ nên $M$ là điểm chính giữa cung $BC \\Rightarrow MB = MC$. Tính góc trong $\\triangle BMI$: $\\widehat{MBI} = \\widehat{MBC} + \\widehat{CBI} = \\frac{A}{2} + \\frac{B}{2}$, và góc ngoài $\\widehat{BIM} = \\widehat{BAI} + \\widehat{ABI} = \\frac{A}{2} + \\frac{B}{2}$. Hai góc bằng nhau nên $\\triangle BMI$ cân tại $M \\Rightarrow MI = MB = MC$! Lại có $\\widehat{IBI_a} = 90^\\circ$ (phân giác trong và ngoài vuông góc) nên $M$ là trung điểm cạnh huyền $II_a \\Rightarrow MI_a = MI$!',
    triggers: [
      'Đề cho đường tròn ngoại tiếp $(O)$ và tâm nội tiếp $I$ (hoặc tâm bàng tiếp $I_a$) của $\\triangle ABC$ → kéo dài $AI$ cắt $(O)$ tại $M$ và gọi ngay **Định lý Đinh ba** $MB = MC = MI = MI_a$!',
      'Đề yêu cầu tính khoảng cách $OI$ theo $R, r$ hoặc chứng minh $R \\ge 2r$ → dùng phương tích của $I$ với $(O)$: $R^2 - OI^2 = IA \\cdot IM$ kết hợp tam giác đồng dạng ra ngay $OI^2 = R^2 - 2Rr$!',
      'Đề cho đường tròn bàng tiếp $(I_a)$ tiếp xúc $BC$ tại $D_a$ và kéo dài $AB, AC$ tại $F_a, E_a$ → nhớ ngay $AE_a = AF_a = p$ (bằng đúng NỬA CHU VI!) và $BD_a = CD = p - c$ (đối xứng với tiếp điểm nội tiếp $D$ qua trung điểm $BC$)!',
    ],
    preconditions: [
      'Chứng minh lại Định lý Đinh ba trong $4$ dòng cộng góc mỗi khi sử dụng trong bài thi KHTN để ăn điểm tuyệt đối.',
      'Nhớ rõ đường kính đường tròn ngoại tiếp $\\triangle BI_a C$ là $II_a$ có tâm là điểm chính giữa cung nhỏ $BC$ (không chứa $A$), KHÔNG phải cung lớn!',
    ],
    falseTriggers: [
      {
        cue: 'Nhầm điểm $M$ (tâm đường tròn đi qua $B, I, C, I_a$) là giao điểm của $AI$ với cạnh $BC$',
        whyTrap: 'Giao điểm $AI$ với $BC$ là chân phân giác, còn $M$ phải là giao điểm của tia $AI$ với **đường tròn ngoại tiếp $(O)$**!',
        doInstead: 'Kéo dài $AI$ xuyên qua $BC$ chạm hẳn vào đường tròn $(O)$ mới được điểm $M$ chính giữa cung $BC$.',
      },
    ],
    keyLemmas: [
      '\\text{Định lý Đinh ba: } M = AI \\cap (O) \\Rightarrow MB = MC = MI = MI_a',
      '\\text{Hệ thức Euler: } OI^2 = R^2 - 2Rr \\Rightarrow R \\ge 2r',
      '\\text{Bàng tiếp } (I_a): \\; AE_a = AF_a = p,\\quad BD_a = CD = p - c,\\quad CD_a = BD = p - b',
    ],
    workedExample: {
      title: 'Chứng minh Định lý Đinh ba & Hệ thức Euler OI² = R² − 2Rr (KHTN Vòng 2)',
      problem:
        'Cho tam giác $ABC$ nội tiếp $(O; R)$ và ngoại tiếp $(I; r)$. Kéo dài $AI$ cắt $(O)$ tại $M$ ($M \\ne A$). Chứng minh $MI = MB = MC$ và $OI^2 = R^2 - 2Rr$.',
      steps: [
        {
          expr: '\\widehat{BAM} = \\widehat{CAM} = \\frac{\\widehat{A}}{2} \\Rightarrow \\text{cung } MB = \\text{cung } MC \\Rightarrow MB = MC \\text{ và } \\widehat{MBC} = \\widehat{MAC} = \\frac{\\widehat{A}}{2}',
          why: 'Tia phân giác $AM$ chia đôi cung $BC$ nên $M$ cách đều $B, C$.',
        },
        {
          expr: '\\widehat{MBI} = \\widehat{MBC} + \\widehat{CBI} = \\frac{\\widehat{A}}{2} + \\frac{\\widehat{B}}{2}; \\quad \\widehat{MIB} = \\widehat{IAB} + \\widehat{IBA} = \\frac{\\widehat{A}}{2} + \\frac{\\widehat{B}}{2} \\Rightarrow MI = MB = MC',
          why: 'Hai góc đáy của $\\triangle MBI$ bằng nhau nên $\\triangle MBI$ cân tại $M$ — hoàn tất Định lý Đinh ba chỉ trong 2 dòng!',
        },
        {
          expr: '\\text{Kẻ đường kính } MN \\text{ của } (O) \\text{ và } IE \\perp AB \\; (IE = r). \\text{ Xét } \\triangle AIE \\text{ và } \\triangle NMB: \\; \\widehat{AEI} = \\widehat{NBM} = 90^\\circ,\\; \\widehat{IAE} = \\widehat{MNB} \\; (\\text{cùng chắn cung } MB)',
          why: 'Tạo cặp tam giác vuông đồng dạng để chuyển tích $IA \\cdot MB$ thành $2Rr$.',
        },
        {
          expr: '\\Rightarrow \\triangle AIE \\sim \\triangle NMB \\Rightarrow \\frac{IA}{NM} = \\frac{IE}{MB} \\Rightarrow IA \\cdot MB = NM \\cdot IE = 2Rr. \\text{ Mà } MB = MI \\Rightarrow IA \\cdot IM = 2Rr',
          why: 'Thay $MB = MI$ từ Định lý Đinh ba để ra chính xác phương tích của điểm $I$ với đường tròn $(O)$!',
        },
        {
          expr: '\\text{Theo phương tích của điểm } I \\text{ nằm trong } (O): \\; IA \\cdot IM = R^2 - OI^2 \\Rightarrow R^2 - OI^2 = 2Rr \\Leftrightarrow OI^2 = R^2 - 2Rr',
          why: 'Khóa trọn Hệ thức Euler tuyệt đẹp! (Và vì $OI^2 \\ge 0$ nên tự động kéo theo BĐT Euler $R \\ge 2r$!).',
        },
      ],
      finalCheck:
        'Kiểm tra với tam giác đều cạnh $a$: $R = \\frac{a\\sqrt{3}}{3}, r = \\frac{a\\sqrt{3}}{6} = \\frac{R}{2} \\Rightarrow OI^2 = R^2 - 2R(R/2) = 0 \\Rightarrow O \\equiv I$ (khớp hoàn toàn!).',
    },
    rubricTraps: [
      'Viết $IA \\cdot IM = OI^2 - R^2$ bị ngược dấu (vì $I$ nằm TRONG $(O)$ nên phải là $R^2 - OI^2$) (-0,25đ).',
      'Quên dùng đường kính $MN$ để có $NM = 2R$ và góc vuông $\\widehat{NBM} = 90^\\circ$.',
      'Nhầm tiếp điểm bàng tiếp $BD_a = BD$ (đúng phải là $BD_a = CD$, tức $D$ và $D_a$ đối xứng qua trung điểm $BC$!).',
    ],
    examScaling: {
      soHaNoi:
        'Định lý Đinh ba rất dễ dùng làm cầu nối cho ý 3 nâng cao ở một số đề thi thử quận.',
      chuyenKhtn:
        'Bổ đề "quốc dân" của Hình học Vòng 2 KHTN: hễ đề có cả $(O)$ và tâm nội tiếp $I$ là lập tức kéo dài $AI$ cắt $(O)$ tại $M$!',
    },
    practiceHints: [
      {
        problem:
          'Dùng Hệ thức Euler $OI^2 = R^2 - 2Rr$, chứng minh trong mọi tam giác ta có $R \\ge 2r$. Dấu "=" xảy ra khi nào?',
        hint1: 'Vì $OI^2 \\ge 0$ nên $R^2 - 2Rr \\ge 0$, chia hai vế cho $R > 0$.',
        hint2: 'Dấu "=" xảy ra khi $OI = 0 \\Leftrightarrow O \\equiv I$.',
        solution:
          'Từ hệ thức Euler $OI^2 = R^2 - 2Rr \\ge 0$, chia cả hai vế cho $R > 0$ ta được $R - 2r \\ge 0 \\Leftrightarrow R \\ge 2r$. Dấu "=" xảy ra khi và chỉ khi $O \\equiv I$, tức tâm ngoại tiếp trùng tâm nội tiếp $\\Leftrightarrow \\triangle ABC$ là tam giác đều.',
        level: 'KHTN',
      },
    ],
  },

  'hh-10': {
    topicId: 'hh-10',
    targetTrack: 'khtn',
    intuition15s:
      'Khi hai đường tròn $(O_1)$ và $(O_2)$ cắt nhau tại $A, B$, hãy nhìn ngay vào **dây cung chung $AB$**: đường nối tâm $O_1 O_2$ luôn là trung trực của $AB$, và mọi điểm $M$ nằm trên đường thẳng $AB$ đều có **cùng phương tích** tới cả hai đường tròn (gọi là **Trục đẳng phương**)! Từ đó nảy ra chiêu "Tâm đẳng phương" siêu mạnh: muốn chứng minh $3$ đường thẳng $AB, CD, EF$ đồng quy, chỉ cần chỉ ra chúng là $3$ dây cung chung của $3$ đường tròn từng đôi một cắt nhau!',
    whyFormulaWorks:
      'Nếu điểm $M$ nằm trên đường thẳng $AB$ (dây chung của $(O_1)$ và $(O_2)$), thì với cát tuyến $MCD$ bất kỳ cắt $(O_1)$ và $MEF$ cắt $(O_2)$, ta có $\\mathcal{P}_{M/(O_1)} = MA \\cdot MB = \\mathcal{P}_{M/(O_2)}$. Ngược lại, gọi $K$ là giao điểm của hai dây chung $AB$ (của $(O_1),(O_2)$) và $CD$ (của $(O_2),(O_3)$): khi đó $K$ có cùng phương tích với cả ba đường tròn, nên $K$ BẮT BUỘC phải nằm trên dây chung $EF$ của $(O_1),(O_3)$ — tức $AB, CD, EF$ đồng quy tại $K$!',
    triggers: [
      'Đề cho hai đường tròn $(O_1), (O_2)$ tiếp xúc nhau tại $A$ → kẻ ngay **tiếp tuyến chung tại $A$** để chuyển góc qua hai đường tròn và sinh song song ($O_1 B \\parallel O_2 C$ khi $B, A, C$ thẳng hàng)!',
      'Đề cho hai đường tròn cắt nhau tại $A, B$ và hỏi chứng minh $3$ đường thẳng đồng quy (đặc biệt $3$ dây cung chung của $3$ tứ giác nội tiếp!) → dùng ngay **Tâm đẳng phương** (chứng minh sơ cấp $5$ dòng qua phương tích đảo)!',
      'Đề cho hai tiếp tuyến chung ngoài $MN$ của $(O_1), (O_2)$ cắt nhau tại $A, B$ → đường thẳng $AB$ luôn đi qua **trung điểm của $MN$** (vì $IM^2 = IA \\cdot IB = IN^2$)!',
    ],
    preconditions: [
      'Khi chứng minh đồng quy bằng Tâm đẳng phương trong đề KHTN, không chỉ gọi tên định lý mà hãy trình bày rõ bằng phương tích: gọi $K = AB \\cap CD$, chỉ ra $KE \\cdot KF = KA \\cdot KB = KC \\cdot KD$ để chứng minh $K, E, F$ thẳng hàng!',
      'Chú ý phân biệt tiếp xúc NGOÀI ($O_1 O_2 = R_1 + R_2$, $A$ nằm giữa $O_1, O_2$) với tiếp xúc TRONG ($O_1 O_2 = |R_1 - R_2|$, $A$ nằm ngoài đoạn $O_1 O_2$).',
    ],
    falseTriggers: [
      {
        cue: 'Gọi $K$ là giao của hai trục đẳng phương mà quên xét khả năng hai dây cung chung SONG SONG với nhau',
        whyTrap: 'Nếu $O_1, O_2, O_3$ thẳng hàng thì ba trục đẳng phương sẽ SONG SONG chứ không đồng quy!',
        doInstead: 'Chỉ rõ ba tâm không thẳng hàng (hoặc hai đường $AB, CD$ cắt nhau tại $K$) trước khi chứng minh đường thứ ba đi qua $K$.',
      },
    ],
    keyLemmas: [
      '\\text{Hai đường tròn cắt nhau tại } A, B: \\quad O_1 O_2 \\perp AB \\text{ tại trung điểm } AB',
      '\\text{Tiếp tuyến chung ngoài } MN \\text{ và dây chung } AB: \\quad I = AB \\cap MN \\Rightarrow IM = IN \\; (IM^2 = IA \\cdot IB = IN^2)',
      '\\text{Tâm đẳng phương: 3 dây chung của 3 đường tròn cắt nhau đôi một thì đồng quy (hoặc đôi một song song)}',
    ],
    workedExample: {
      title: 'Dây chung đi qua trung điểm tiếp tuyến chung ngoài (KHTN Vòng 1–2)',
      problem:
        'Hai đường tròn $(O_1)$ và $(O_2)$ cắt nhau tại $A$ và $B$. Tiếp tuyến chung ngoài của hai đường tròn tiếp xúc với $(O_1)$ tại $M$ và tiếp xúc với $(O_2)$ tại $N$. Gọi $I$ là giao điểm của đường thẳng $AB$ với đoạn thẳng $MN$. Chứng minh $I$ là trung điểm của $MN$.',
      steps: [
        {
          expr: '\\text{Trong } (O_1): \\; IM \\text{ là tiếp tuyến},\\; IAB \\text{ là cát tuyến} \\Rightarrow \\widehat{IMA} = \\widehat{IBM} \\text{ (cùng chắn cung } MA)',
          why: 'Xây dựng tam giác đồng dạng từ góc tạo bởi tia tiếp tuyến và dây cung.',
        },
        {
          expr: '\\triangle IMA \\sim \\triangle IBM \\; (\\text{g.g}) \\Rightarrow \\frac{IM}{IB} = \\frac{IA}{IM} \\Rightarrow IM^2 = IA \\cdot IB',
          why: 'Thu biểu thức phương tích của điểm $I$ đối với đường tròn $(O_1)$.',
        },
        {
          expr: '\\text{Trong } (O_2): \\; IN \\text{ là tiếp tuyến},\\; IAB \\text{ là cát tuyến} \\Rightarrow \\triangle INA \\sim \\triangle IBN \\; (\\text{g.g}) \\Rightarrow IN^2 = IA \\cdot IB',
          why: 'Áp dụng y hệt cho đường tròn $(O_2)$ để thu cùng vế phải $IA \\cdot IB$.',
        },
        {
          expr: 'IM^2 = IN^2 \\; (IM, IN > 0) \\Rightarrow IM = IN \\Rightarrow I \\text{ là trung điểm } MN',
          why: 'So sánh hai đẳng thức suy ra ngay $IM = IN$ (chỉ $4$ bước nhưng là bổ đề cực đắt dùng giải nhiều bài khó!).',
        },
      ],
      finalCheck:
        'Chú ý: nếu đường thẳng $AB$ còn cắt tiếp tuyến chung thứ hai $M\'N\'$ tại $I\'$ thì $I\'$ cũng là trung điểm $M\'N\'$, suy ra $AB$ là đường trung bình của hình thang $MNN\'M\'$!',
    },
    rubricTraps: [
      'Kẻ đường thẳng $AB$ cắt $MN$ nhưng quên kiểm tra thứ tự $A$ nằm giữa $I$ và $B$ khi xét hai tam giác đồng dạng.',
      'Dùng từ "Tâm đẳng phương" mà không viết bước chứng minh bằng phương tích trong kỳ thi vào 10 (-0,25đ).',
      'Quên trường hợp hai đường tròn tiếp xúc trong và tiếp xúc ngoài có vị trí tâm $O_1, O_2, A$ khác nhau.',
    ],
    examScaling: {
      soHaNoi:
        'Mô hình hai đường tròn tiếp xúc nhau hoặc cắt nhau thường xuất hiện ở các đề thi thử phân loại mạnh.',
      chuyenKhtn:
        'Chuyên đề cực kỳ trọng tâm của Hình học Vòng 1 & Vòng 2 KHTN: tâm đẳng phương là vũ khí chứng minh đồng quy đẹp nhất!',
    },
    practiceHints: [
      {
        problem:
          'Cho hai đường tròn $(O_1)$ và $(O_2)$ tiếp xúc ngoài tại $A$. Một đường thẳng qua $A$ cắt $(O_1)$ tại $B$ và cắt $(O_2)$ tại $C$ ($B, C \\ne A$). Chứng minh $O_1 B \\parallel O_2 C$.',
        hint1: 'Vì hai đường tròn tiếp xúc ngoài tại $A$ nên $O_1, A, O_2$ thẳng hàng ($A$ nằm giữa $O_1, O_2$).',
        hint2: 'So sánh góc $\\widehat{O_1 BA} = \\widehat{O_1 AB}$ (tam giác cân) với góc đối đỉnh $\\widehat{O_2 AC} = \\widehat{O_2 CA}$.',
        solution:
          'Vì $(O_1)$ và $(O_2)$ tiếp xúc ngoài tại $A$ nên $O_1, A, O_2$ thẳng hàng. Ta có $\\triangle O_1 AB$ cân tại $O_1 \\Rightarrow \\widehat{O_1 BA} = \\widehat{O_1 AB}$; $\\triangle O_2 AC$ cân tại $O_2 \\Rightarrow \\widehat{O_2 CA} = \\widehat{O_2 AC}$. Mà $\\widehat{O_1 AB} = \\widehat{O_2 AC}$ (đối đỉnh), suy ra $\\widehat{O_1 BA} = \\widehat{O_2 CA}$. Hai góc này ở vị trí so le trong nên $O_1 B \\parallel O_2 C$.',
        level: 'Cận Chuyên',
      },
    ],
  },

  'hh-9': {
    topicId: 'hh-9',
    targetTrack: 'khtn',
    intuition15s:
      'Định lý **Menelaus** (chứng minh $3$ điểm thẳng hàng) và **Ceva** (chứng minh $3$ đường đồng quy) cùng tuân theo một nhịp điệu "đi vòng quanh $3$ cạnh tam giác $ABC$": **Đỉnh $\\to$ Điểm chia $\\to$ Đỉnh kế tiếp**! Cứ nhân $3$ tỉ số theo một vòng khép kín $\\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = 1$: nếu $3$ điểm $D, E, F$ thẳng hàng (cắt $2$ cạnh trong + $1$ cạnh ngoài, hoặc cả $3$ ngoài) thì đó là Menelaus; nếu $AD, BE, CF$ đồng quy thì đó là Ceva!',
    whyFormulaWorks:
      'Cả hai định lý đều chứng minh cực gọn bằng cách kẻ một đường thẳng phụ song song rồi dùng định lý Thales (cho Menelaus) hoặc dùng tỉ số diện tích $\\frac{DB}{DC} = \\frac{S_{\\triangle PAB}}{S_{\\triangle PAC}}$ (cho Ceva: nhân $3$ tỉ số diện tích lại thì tử và mẫu triệt tiêu sạch về đúng $1$!). Hơn nữa, ghép chung Ceva và Menelaus trên cùng một tam giác lập tức cho $\\frac{DB}{DC} = \\frac{QB}{QC}$ (hàng điểm điều hòa)!',
    triggers: [
      'Đề yêu cầu chứng minh $3$ điểm $D, E, F$ nằm trên $3$ đường thẳng chứa $3$ cạnh $\\triangle ABC$ thẳng hàng (đặc biệt khi đã có sẵn nhiều tỉ số cạnh hoặc phân giác/đường cao) → bật ngay **Menelaus đảo**!',
      'Đề yêu cầu chứng minh $3$ đường thẳng $AD, BE, CF$ đồng quy (ví dụ $3$ đường nối đỉnh với tiếp điểm đường tròn nội tiếp!) → bật ngay **Ceva đảo**!',
      'Đề hỏi tỉ số đoạn thẳng phức tạp trên tam giác bị cắt bởi hai đường chéo nhau → áp **Menelaus thuận** hoặc **tỉ số diện tích**!',
    ],
    preconditions: [
      'Trong Menelaus đảo, ngoài tích $3$ tỉ số bằng $1$, BẮT BUỘC kiểm tra **điều kiện vị trí**: trong $3$ điểm $D, E, F$ phải có ĐÚNG $2$ điểm nằm trên cạnh và $1$ điểm nằm trên phần kéo dài (hoặc cả $3$ điểm đều nằm trên phần kéo dài)! Nếu cả $3$ điểm nằm trên $3$ cạnh thì tích bằng $1$ lại cho đồng quy (Ceva), KHÔNG thẳng hàng!',
      'Trong kỳ thi vào 10 KHTN, khi dùng Menelaus hoặc Ceva hãy trình bày kèm 4 dòng chứng minh bổ đề bằng kẻ đường song song (Thales) để đảm bảo ăn $100\\%$ điểm trình bày.',
    ],
    falseTriggers: [
      {
        cue: 'Viết sai vòng tỉ số Menelaus kiểu $\\frac{FA}{FB} \\cdot \\frac{DC}{DB} \\cdot \\frac{EC}{EA} = 1$ (đảo lộn tử mẫu ở phân số giữa!)',
        whyTrap: 'Không nối đuôi được "B dưới mẫu $\\to$ B lên tử" nên sai hoàn toàn công thức!',
        doInstead: 'Kiểm tra nguyên tắc **nối đuôi đỉnh**: $\\frac{FA}{\\mathbf{FB}} \\cdot \\frac{\\mathbf{DB}}{\\mathbf{DC}} \\cdot \\frac{\\mathbf{EC}}{EA} = 1$ (đỉnh ở mẫu phân số trước phải khớp đỉnh ở tử phân số sau!).',
      },
    ],
    keyLemmas: [
      '\\text{Menelaus (} D, E, F \\text{ thẳng hàng): } \\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = 1 \\quad (\\text{1 hoặc 3 điểm ngoài cạnh})',
      '\\text{Ceva (} AD, BE, CF \\text{ đồng quy): } \\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = 1 \\quad (\\text{0 hoặc 2 điểm ngoài cạnh})',
      '\\text{Tỉ số diện tích: } \\frac{DB}{DC} = \\frac{S_{\\triangle ABD}}{S_{\\triangle ACD}} = \\frac{S_{\\triangle PBD}}{S_{\\triangle PCD}} = \\frac{S_{\\triangle PAB}}{S_{\\triangle PAC}}',
    ],
    workedExample: {
      title: 'Dùng Ceva chứng minh 3 đường nối đỉnh với tiếp điểm nội tiếp đồng quy (Điểm Gergonne)',
      problem:
        'Cho tam giác $ABC$ có đường tròn nội tiếp $(I)$ tiếp xúc với các cạnh $BC, CA, AB$ lần lượt tại $D, E, F$. Chứng minh ba đường thẳng $AD, BE, CF$ đồng quy.',
      steps: [
        {
          expr: 'AF = AE,\\quad BD = BF,\\quad CE = CD \\quad (\\text{tính chất hai tiếp tuyến cắt nhau của } (I))',
          why: 'Liệt kê 3 cặp đoạn tiếp tuyến bằng nhau xuất phát từ 3 đỉnh tam giác.',
        },
        {
          expr: '\\frac{FA}{FB} \\cdot \\frac{DB}{DC} \\cdot \\frac{EC}{EA} = \\frac{AE}{BD} \\cdot \\frac{BD}{CD} \\cdot \\frac{CD}{AE} = 1',
          why: 'Thay các cặp đoạn bằng nhau vào tích Ceva — mọi thừa số ở tử và mẫu triệt tiêu sạch sẽ về đúng $1$!',
        },
        {
          expr: '\\text{Gọi } P = BE \\cap CF \\text{ và } D\' = AP \\cap BC \\text{ (vì } D, E, F \\text{ nằm trên các cạnh nên } P \\text{ nằm trong } \\triangle ABC \\text{ và } D\' \\text{ nằm trên cạnh } BC\\text{)}',
          why: 'Chứng minh Ceva đảo trực tiếp bằng phương pháp trùng điểm (không cần công nhận định lý mà vẫn cực ngắn!).',
        },
        {
          expr: '\\frac{D\'B}{D\'C} = \\frac{S_{\\triangle PAB}}{S_{\\triangle PAC}},\\; \\frac{EC}{EA} = \\frac{S_{\\triangle PBC}}{S_{\\triangle PAB}},\\; \\frac{FA}{FB} = \\frac{S_{\\triangle PAC}}{S_{\\triangle PBC}} \\Rightarrow \\frac{FA}{FB}\\cdot\\frac{D\'B}{D\'C}\\cdot\\frac{EC}{EA} = 1 \\Rightarrow \\frac{D\'B}{D\'C} = \\frac{DB}{DC} \\Rightarrow D\' \\equiv D',
          why: 'Hai điểm $D, D\'$ cùng nằm trên đoạn thẳng $BC$ và chia $BC$ theo cùng tỉ số nên trùng nhau $\\Rightarrow AD, BE, CF$ đồng quy tại $P$ (điểm Gergonne)!',
        },
      ],
      finalCheck:
        'Chứng minh hoàn toàn khép kín bằng tỉ số diện tích lớp 8, đạt điểm tối đa trong mọi barem KHTN.',
    },
    rubricTraps: [
      'Quên kiểm tra điều kiện số điểm nằm ngoài cạnh khi dùng Menelaus đảo hay Ceva đảo (-0,5đ).',
      'Viết đảo lộn tử/mẫu của một trong ba tỉ số khiến công thức sai.',
      'Áp dụng Ceva/Menelaus mà không chứng minh bổ đề ngắn khi bài thi yêu cầu lập luận sơ cấp.',
    ],
    examScaling: {
      soHaNoi:
        'Ít dùng trực tiếp ở Sở HN, nhưng tỉ số diện tích giúp giải đẹp các bài tính tỉ số đoạn thẳng.',
      chuyenKhtn:
        'Bộ đôi không thể thiếu của Câu III Vòng 1 & Vòng 2 KHTN: cực nhạy cho chứng minh $3$ điểm thẳng hàng và $3$ đường đồng quy.',
    },
    practiceHints: [
      {
        problem:
          'Cho $\\triangle ABC$, $M$ là trung điểm $BC$, $N$ thuộc $AC$ sao cho $AN = 2NC$, $P = AM \\cap BN$. Tính tỉ số $\\frac{AP}{PM}$ bằng Menelaus.',
        hint1: 'Áp dụng Menelaus cho $\\triangle AMC$ và cát tuyến $B - P - N$.',
        hint2: 'Viết vòng đỉnh quanh $\\triangle AMC$: $\\frac{PA}{PM} \\cdot \\frac{BM}{BC} \\cdot \\frac{NC}{NA} = 1$.',
        solution:
          'Áp dụng định lý Menelaus cho $\\triangle AMC$ với cát tuyến $BPN$ (cắt $AM$ tại $P$, $MC$ kéo dài tại $B$, $CA$ tại $N$): $\\frac{PA}{PM} \\cdot \\frac{BM}{BC} \\cdot \\frac{NC}{NA} = 1$. Thay $\\frac{BM}{BC} = \\frac{1}{2}$ và $\\frac{NC}{NA} = \\frac{1}{2}$: $\\frac{PA}{PM} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = 1 \\Rightarrow \\frac{PA}{PM} = 4$.',
        level: 'KHTN',
      },
    ],
  },

  'hh-7': {
    topicId: 'hh-7',
    targetTrack: 'khtn',
    intuition15s:
      'Từ điểm $M$ trên đường tròn ngoại tiếp $(O)$ của $\\triangle ABC$, ba hình chiếu $D, E, F$ xuống ba cạnh luôn thẳng hàng (**Đường thẳng Simson**). Còn bốn đường thẳng đôi một cắt nhau tạo bốn tam giác có bốn đường tròn ngoại tiếp đồng quy tại **Điểm Miquel** — tâm của phép vị tự quay.',
    whyFormulaWorks:
      'Với Đường thẳng Simson: các góc vuông tạo sẵn $3$ tứ giác nội tiếp $MDEC, MFEA, MBFD$; cộng hai góc $\\widehat{DEF} = \\widehat{DEM} + \\widehat{MEF}$ quy về cùng góc chắn cung của tứ giác nội tiếp $MABC$ sẽ thấy tổng đúng bằng $180^\\circ$ (nên $D, E, F$ thẳng hàng!). Với Điểm Miquel của tứ giác toàn phần: gọi $M$ là giao thứ hai của $(ADE)$ và $(BDF)$, chỉ cần cộng góc nội tiếp 2 dòng là chứng minh được ngay $M$ thuộc cả $(CEF)$ và $(ABC)$, đồng thời $\\triangle MAB \\sim \\triangle MDE$ (phép vị tự quay tâm $M$)!',
    triggers: [
      'Đề cho điểm $M \\in (O)$ ngoại tiếp $\\triangle ABC$ và hạ các đường vuông góc xuống $3$ cạnh → nghĩ ngay tới **Đường thẳng Simson** (và mở rộng **Đường thẳng Steiner**: đối xứng của $M$ qua $3$ cạnh thẳng hàng và đi qua trực tâm $H$)!',
      'Đề cho hai đường tròn cắt nhau tại $A, M$ và cát tuyến qua $A$ cắt hai đường tròn tại $B, C$ → nối $MB, MC$: hình dạng $\\triangle MBC$ luôn ĐỒNG DẠNG không đổi khi cát tuyến quay quanh $A$ (Phép vị tự quay tâm $M$)!',
      'Đề cho $3$ điểm $D, E, F$ trên $3$ cạnh $\\triangle ABC$, hỏi giao của $3$ đường tròn $(AEF), (BFD), (CDE)$ → gọi ngay **Điểm Miquel**!',
    ],
    preconditions: [
      'Trong Đường thẳng Simson, luôn để ý cung $M$ nằm trên cung nhỏ nào (ví dụ cung nhỏ $BC$) để xác định đúng chân vuông góc nào nằm TRONG cạnh, chân nào nằm NGOÀI phần kéo dài cạnh — tránh nhầm góc bằng với góc bù!',
      'Trong Phép vị tự quay tâm $M$ ($\\triangle MAB \\sim \\triangle MCD$), nhớ ngay hệ quả song sinh cực mạnh: nếu $\\triangle MAB \\sim \\triangle MCD$ cùng hướng thì tự động $\\triangle MAC \\sim \\triangle MBD$!',
    ],
    falseTriggers: [
      {
        cue: 'Thấy $\\triangle MAB \\sim \\triangle MCD$ nhưng quên kiểm tra hai tam giác có **cùng hướng quay** không trước khi suy ra $\\triangle MAC \\sim \\triangle MBD$',
        whyTrap: 'Cặp góc $\\widehat{AMC} = \\widehat{BMD}$ chỉ đúng khi $\\widehat{AMB}$ và $\\widehat{CMD}$ quay theo cùng một chiều (cộng hoặc trừ cùng một góc xen giữa $\\widehat{BMC}$)!',
        doInstead: 'Luôn kiểm tra trực tiếp trên hình phép cộng/trừ góc $\\widehat{AMC} = \\widehat{AMB} \\pm \\widehat{BMC} = \\widehat{CMD} \\pm \\widehat{BMC} = \\widehat{BMD}$ rồi mới kết luận đồng dạng (c.g.c)!',
      },
    ],
    keyLemmas: [
      '\\text{Simson: } M \\in (ABC),\\; MD \\perp BC,\\; ME \\perp CA,\\; MF \\perp AB \\Rightarrow D, E, F \\text{ thẳng hàng}',
      '\\text{Phép vị tự quay song sinh: } \\triangle MAB \\sim \\triangle MCD \\text{ (cùng hướng)} \\Rightarrow \\triangle MAC \\sim \\triangle MBD',
      '\\text{Miquel: } D \\in BC,\\; E \\in CA,\\; F \\in AB \\Rightarrow (AEF),\\; (BFD),\\; (CDE) \\text{ đồng quy tại } M',
    ],
    workedExample: {
      title: 'Chứng minh Đường thẳng Simson chặt chẽ không nhảy bước (KHTN Vòng 2)',
      problem:
        'Cho tam giác $ABC$ nội tiếp $(O)$ và điểm $M$ thuộc cung nhỏ $BC$ ($M \\ne B, C$). Kẻ $MD \\perp BC, ME \\perp CA, MF \\perp AB$. Chứng minh $D, E, F$ thẳng hàng.',
      steps: [
        {
          expr: '\\widehat{MFB} = \\widehat{MDB} = 90^\\circ \\Rightarrow MFDB \\text{ nội tiếp} \\Rightarrow \\widehat{MDF} = \\widehat{MBF} \\text{ (hoặc bù } \\widehat{MBA} \\text{ tùy vị trí } F\\text{)}',
          why: 'Ghi nhận tứ giác nội tiếp thứ nhất (xét trường hợp $D \\in BC, E \\in AC, F$ nằm trên tia đối tia $BA$): tứ giác $BFMD$ nội tiếp có $D, F$ nằm về hai phía của $MB$ nên $\\widehat{FDM} + \\widehat{FBM} = 180^\\circ \\Rightarrow \\widehat{FDM} = 180^\\circ - \\widehat{FBM} = \\widehat{ABM}$.',
        },
        {
          expr: '\\widehat{MDC} = \\widehat{MEC} = 90^\\circ \\Rightarrow MDEC \\text{ nội tiếp} \\Rightarrow \\widehat{MDE} = \\widehat{MCE} = \\widehat{MCA}',
          why: 'Ghi nhận tứ giác nội tiếp thứ hai (hai đỉnh $D, E$ cùng nhìn $MC$ dưới góc $90^\\circ$) để đổi góc $\\widehat{MDE}$ sang góc của tứ giác $ABMC$.',
        },
        {
          expr: '\\text{Trong } (O): \\text{ tứ giác } ABMC \\text{ nội tiếp} \\Rightarrow \\widehat{ABM} + \\widehat{ACM} = 180^\\circ',
          why: 'Khai thác giả thiết quyết định $M \\in (O)$ để liên kết góc tại $B$ và góc tại $C$!',
        },
        {
          expr: '\\widehat{FDM} + \\widehat{MDE} = (180^\\circ - \\widehat{ABM}) + \\widehat{ACM} \\text{ (kiểm tra vị trí } F\\text{! Nếu } F \\text{ nằm trên tia đối } BA \\text{ thì } \\widehat{FDM} = 180^\\circ - \\widehat{FBM} = \\widehat{ABM}, \\text{ cộng } \\widehat{MDE} = \\widehat{ACM} \\text{ ra đúng } 180^\\circ!)',
          why: 'Kiểm tra dấu góc kỹ ở đỉnh $B$: khi $F$ thuộc tia đối tia $BA$, tứ giác $MDFB$ có $D, F$ nằm về hai phía của $MB$ nên $\\widehat{FDM} + \\widehat{FBM} = 180^\\circ \\Rightarrow \\widehat{FDM} = 180^\\circ - \\widehat{FBM} = \\widehat{ABM}$. Khi đó $\\widehat{FDM} + \\widehat{MDE} = \\widehat{ABM} + \\widehat{ACM} = 180^\\circ \\Rightarrow F, D, E$ thẳng hàng!',
          warn: 'Đây là điểm dễ nhầm nhất khi vẽ hình Simson: luôn kiểm tra xem $D, F$ nằm cùng phía hay khác phía $MB$ để chọn dấu $=$ hay $180^\\circ -$ chính xác!',
        },
      ],
      finalCheck:
        'Cả 3 tứ giác nội tiếp ($MDFB, MDEC, ABMC$) liên kết khép kín ra đúng tổng góc $180^\\circ$ tại $D$.',
    },
    rubricTraps: [
      'Nhầm $D, F$ nằm cùng phía hay khác phía $MB$ khiến tổng hai góc không ra $180^\\circ$ (-0,5đ).',
      'Quên chứng minh tứ giác $MDFB$ và $MDEC$ nội tiếp trước khi đổi góc.',
      'Dùng phép vị tự quay song sinh mà không chứng minh cặp tam giác đồng dạng (c.g.c) bằng ngôn ngữ lớp 9.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trực tiếp ở Sở HN.',
      chuyenKhtn:
        'Đặc sản của Câu 3c Vòng 2 KHTN (mức $9 - 10$ điểm): Phép vị tự quay song sinh và điểm Miquel xử lý cực mượt các bài hình động có đường thẳng quay quanh giao điểm hai đường tròn!',
    },
    practiceHints: [
      {
        problem:
          'Cho hai đường tròn $(O_1), (O_2)$ cắt nhau tại $A, M$. Một đường thẳng $d$ quay quanh $A$ cắt $(O_1)$ tại $B$ và cắt $(O_2)$ tại $C$ ($A$ nằm giữa $B$ và $C$). Chứng minh số đo các góc của $\\triangle MBC$ không đổi khi $d$ quay quanh $A$.',
        hint1: 'Trên $(O_1)$, góc $\\widehat{MBA}$ chắn cung cố định nào?',
        hint2: 'Cả $\\widehat{MBA}$ (chắn cung $AM$ của $(O_1)$) và $\\widehat{MCA}$ (chắn cung $AM$ của $(O_2)$) đều là các góc nội tiếp chắn cung cố định!',
        solution:
          'Khi đường thẳng $d$ quay quanh $A$ ($A$ nằm giữa $B, C$), trên $(O_1)$ góc $\\widehat{MBC} = \\widehat{MBA}$ là góc nội tiếp chắn cung cố định $AM$ nên có số đo không đổi. Tương tự trên $(O_2)$, góc $\\widehat{MCB} = \\widehat{MCA}$ chắn cung cố định $AM$ nên cũng không đổi. Suy ra $\\widehat{BMC} = 180^\\circ - \\widehat{MBC} - \\widehat{MCB}$ không đổi. Vậy $\\triangle MBC$ luôn giữ nguyên hình dạng (đồng dạng với chính nó tại mọi vị trí của $d$).',
        level: 'KHTN',
      },
    ],
  },

  'hh-11a': {
    topicId: 'hh-11a',
    targetTrack: 'khtn',
    intuition15s:
      'Hai tia xuất phát từ cùng một đỉnh $A$ của $\\triangle ABC$ gọi là **đẳng giác** nếu chúng đối xứng nhau qua tia phân giác trong góc $A$ (ví dụ đường cao $AH$ và đường bán kính ngoại tiếp $AO$ luôn là một cặp tia đẳng giác!). Đặc biệt, tia đối xứng với **đường trung tuyến $AM$** qua phân giác góc $A$ gọi là **Đường đối trung (Symmedian)** — và cách dựng nó cực bất ngờ: chính là đường nối $A$ với giao điểm $S$ của **hai tiếp tuyến tại $B$ và $C$** của đường tròn $(O)$!',
    whyFormulaWorks:
      'Tại sao $AS$ (với $SB, SC$ là tiếp tuyến $(O)$) lại là đường đối trung? Vì mọi điểm trên đường đối trung đều có khoảng cách tới hai cạnh $AB, AC$ tỉ lệ thuận với $AB, AC$ (ngược với trung tuyến có khoảng cách tỉ lệ nghịch!). Xét $SB = SC$, hai tam giác có đáy $AB, AC$ dễ thấy tỉ lệ $\\frac{KB}{KC} = \\frac{AB^2}{AC^2}$ (với $K = AS \\cap BC$)! Và một tính chất siêu đẹp của đường đối trung: nó cắt $(O)$ tại $D$ tạo thành **tứ giác điều hòa $ABDC$** ($AB \\cdot CD = AC \\cdot BD$)!',
    triggers: [
      'Đề cho $\\triangle ABC$ nội tiếp $(O)$ và hai tiếp tuyến tại $B, C$ cắt nhau tại $S$, nối $AS$ cắt $BC$ tại $K$ và $(O)$ tại $D$ → bật ngay toàn bộ kho báu **Đường đối trung**: $\\widehat{BAK} = \\widehat{CAM}$, $\\frac{KB}{KC} = \\frac{AB^2}{AC^2}$, và $AB \\cdot CD = AC \\cdot BD$!',
      'Đề cho hai tia $AD, AE$ thỏa $\\widehat{BAD} = \\widehat{CAE}$ (đẳng giác!) → nhớ ngay hai cặp đẳng giác kinh điển: **(Đường cao $AH$, Đường kính $AO$)** và **(Trung tuyến $AM$, Đối trung $AS$)**!',
    ],
    preconditions: [
      'Trong phòng thi vào 10 KHTN, không được mặc định gọi "đường đối trung" để viết thẳng $\\frac{KB}{KC} = \\frac{AB^2}{AC^2}$ mà chưa chứng minh (cách chứng minh sơ cấp cực gọn chỉ $5$ dòng bằng cặp tam giác đồng dạng $\\triangle SDB \\sim \\triangle SBA$ và $\\triangle SDC \\sim \\triangle SCA$)!',
    ],
    falseTriggers: [
      {
        cue: 'Nhầm tỉ số chân đường đối trung $\\frac{KB}{KC} = \\frac{AB}{AC}$ (đó là chân đường phân giác, KHÔNG phải đối trung!)',
        whyTrap: 'Chân phân giác chia $BC$ theo tỉ số $\\frac{AB}{AC}$; còn chân đường đối trung chia $BC$ theo tỉ số BÌNH PHƯƠNG $\\frac{AB^2}{AC^2}$!',
        doInstead: 'Nhớ bảng 3 tỉ số chia cạnh $BC$: Trung tuyến $1 : 1$ | Phân giác $AB : AC$ | Đối trung $AB^2 : AC^2$!',
      },
    ],
    keyLemmas: [
      '\\text{Cặp tia đẳng giác: } \\widehat{BAH} = \\widehat{CAO} \\quad (H \\text{ trực tâm},\\; O \\text{ tâm ngoại tiếp})',
      '\\text{Tiếp tuyến } SB, SC \\text{ của } (O),\\; AS \\cap (O) = D,\\; AS \\cap BC = K \\Rightarrow AB \\cdot CD = AC \\cdot BD',
      '\\text{Tỉ số đường đối trung: } \\frac{KB}{KC} = \\frac{AB^2}{AC^2} \\text{ và } \\widehat{BAK} = \\widehat{CAM} \\; (M \\text{ trung điểm } BC)',
    ],
    workedExample: {
      title: 'Chứng minh sơ cấp Tứ giác điều hòa & Tỉ số đường đối trung KB/KC = AB²/AC²',
      problem:
        'Cho tam giác $ABC$ nội tiếp $(O)$. Hai tiếp tuyến tại $B$ và $C$ của $(O)$ cắt nhau tại $S$. Đường thẳng $AS$ cắt $(O)$ tại $D$ ($D \\ne A$) và cắt $BC$ tại $K$. Chứng minh $AB \\cdot CD = AC \\cdot BD$ và $\\frac{KB}{KC} = \\frac{AB^2}{AC^2}$.',
      steps: [
        {
          expr: '\\triangle SDB \\sim \\triangle SBA \\; (\\text{g.g: chung } \\widehat{S},\\; \\widehat{SBD} = \\widehat{SAB}) \\Rightarrow \\frac{DB}{BA} = \\frac{SB}{SA}',
          why: 'Khai thác tiếp tuyến $SB$ và cát tuyến $SDA$ để lập tỉ số độ dài.',
        },
        {
          expr: '\\triangle SDC \\sim \\triangle SCA \\; (\\text{g.g}) \\Rightarrow \\frac{DC}{CA} = \\frac{SC}{SA}',
          why: 'Làm tương tự với tiếp tuyến $SC$ và cùng cát tuyến $SDA$.',
        },
        {
          expr: '\\text{Vì } SB = SC \\Rightarrow \\frac{DB}{BA} = \\frac{DC}{CA} \\Leftrightarrow AB \\cdot CD = AC \\cdot BD',
          why: 'Hai tiếp tuyến cắt nhau bằng nhau khóa ngay đẳng thức tứ giác điều hòa $AB \\cdot CD = AC \\cdot BD$!',
        },
        {
          expr: '\\frac{KB}{KC} = \\frac{S_{\\triangle ABD}}{S_{\\triangle ACD}} = \\frac{\\frac{1}{2}AB \\cdot BD \\sin\\widehat{ABD}}{\\frac{1}{2}AC \\cdot CD \\sin\\widehat{ACD}} = \\frac{AB \\cdot BD}{AC \\cdot CD} = \\frac{AB}{AC} \\cdot \\frac{AB}{AC} = \\frac{AB^2}{AC^2}',
          why: 'Vì tứ giác $ABDC$ nội tiếp nên $\\widehat{ABD} + \\widehat{ACD} = 180^\\circ \\Rightarrow \\sin\\widehat{ABD} = \\sin\\widehat{ACD}$ (hoặc dùng hai cặp đồng dạng $\\triangle KBA \\sim \\triangle KDC$ và $\\triangle KBD \\sim \\triangle KCA$ hoàn toàn lớp 8–9 không cần $\\sin$!).',
          warn: 'Cách thuần lớp 8 không dùng $\\sin$: $\\triangle KBA \\sim \\triangle KDC \\Rightarrow \\frac{KB}{KD} = \\frac{AB}{CD}$ và $\\triangle KBD \\sim \\triangle KCA \\Rightarrow \\frac{KD}{KC} = \\frac{BD}{AC}$. Nhân hai vế: $\\frac{KB}{KC} = \\frac{AB \\cdot BD}{AC \\cdot CD} = \\frac{AB^2}{AC^2}$!',
        },
      ],
      finalCheck:
        'Chứng minh bằng hai cặp tam giác đồng dạng hoàn toàn thuần THCS, sạch bong và chỉ dài $6$ dòng!',
    },
    rubricTraps: [
      'Dùng trực tiếp tính chất đường đối trung mà không chứng minh sơ cấp ($-0{,}5$đ).',
      'Nhầm thứ tự đỉnh đồng dạng $\\triangle KBA \\sim \\triangle KDC$ thành $\\triangle KCD$.',
      'Quên rằng $AB \\cdot CD = AC \\cdot BD$ chỉ xảy ra khi $D$ nằm trên cung $BC$ không chứa $A$ (tức $ABDC$ là tứ giác nội tiếp theo đúng thứ tự đỉnh!).',
    ],
    examScaling: {
      soHaNoi:
        'Không thi đường đối trung ở công lập Sở HN.',
      chuyenKhtn:
        'Là một trong những mô hình đẹp và "hot" nhất Câu 3 Vòng 2 KHTN những năm gần đây: gặp hai tiếp tuyến tại $B, C$ cắt nhau tại $S$ là bật ngay radar đường đối trung!',
    },
    practiceHints: [
      {
        problem:
          'Cho $\\triangle ABC$ nhọn nội tiếp $(O)$, đường cao $AH$. Chứng minh $\\widehat{BAH} = \\widehat{CAO}$ (hai tia $AH$ và $AO$ đẳng giác).',
        hint1: 'Kẻ đường kính $AD$ của $(O)$ để có $\\widehat{ACD} = 90^\\circ$.',
        hint2: 'So sánh $\\widehat{BAH} = 90^\\circ - \\widehat{ABC}$ và $\\widehat{CAD} = 90^\\circ - \\widehat{ADC}$, mà $\\widehat{ABC} = \\widehat{ADC}$ (cùng chắn cung $AC$).',
        solution:
          'Kẻ đường kính $AD$ của $(O)$, suy ra $\\widehat{ACD} = 90^\\circ$. Trong $\\triangle ABH$ vuông tại $H$: $\\widehat{BAH} = 90^\\circ - \\widehat{ABC}$. Trong $\\triangle ACD$ vuông tại $C$: $\\widehat{CAD} = 90^\\circ - \\widehat{ADC}$. Vì $A, B, D, C$ cùng thuộc $(O)$ nên $\\widehat{ABC} = \\widehat{ADC}$ (cùng chắn cung nhỏ $AC$). Vậy $\\widehat{BAH} = \\widehat{CAD} = \\widehat{CAO}$.',
        level: 'Cận Chuyên',
      },
    ],
  },

  'hh-11b': {
    topicId: 'hh-11b',
    targetTrack: 'khtn',
    intuition15s:
      'Định lý **Ptolemy** nói một quy luật tuyệt đẹp cho mọi tứ giác lồi $ABCD$: tích hai đường chéo luôn $\\le$ tổng tích hai cặp cạnh đối: $AC \\cdot BD \\le AB \\cdot CD + AD \\cdot BC$, và **dấu "=" xảy ra khi và chỉ khi tứ giác $ABCD$ nội tiếp**! Nhờ nó, với $M$ nằm trên cung nhỏ $BC$ của tam giác đều $ABC$ nội tiếp $(O)$, ta chia ngay hai vế cho cạnh $a$ để ra $MA = MB + MC$ trong đúng 1 dòng!',
    whyFormulaWorks:
      'Cách chứng minh sơ cấp kinh điển (chỉ dùng lớp 8–9!): lấy điểm $E$ nằm trong (hoặc trên đường chéo $BD$ khi tứ giác nội tiếp) sao cho $\\widehat{BAE} = \\widehat{CAD}$ và $\\widehat{ABE} = \\widehat{ACD}$ (tức $\\triangle ABE \\sim \\triangle ACD$). Khi đó $\\frac{BE}{CD} = \\frac{AB}{AC} \\Rightarrow AB \\cdot CD = AC \\cdot BE$. Tiếp tục chứng minh $\\triangle ABC \\sim \\triangle AED$ (c.g.c) $\\Rightarrow AD \\cdot BC = AC \\cdot ED$. Cộng hai vế: $AB \\cdot CD + AD \\cdot BC = AC(BE + ED) \\ge AC \\cdot BD$ (theo bất đẳng thức tam giác $BE + ED \\ge BD$, dấu "=" khi $E \\in BD \\Leftrightarrow ABCD$ nội tiếp)!',
    triggers: [
      'Đề cho tứ giác nội tiếp (đặc biệt $M$ chạy trên đường tròn ngoại tiếp tam giác đều/cân) và hỏi chứng minh $MA = MB + MC$ hay $MA \\cdot BC = MB \\cdot AC + MC \\cdot AB$ → áp ngay **Định lý Ptolemy**!',
      'Đề yêu cầu chứng minh bất đẳng thức độ dài đoạn thẳng kiểu $AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD$ (hoặc cực trị tổng $MB + MC$) → dùng **BĐT Ptolemy**!',
    ],
    preconditions: [
      'BẮT BUỘC xếp đúng thứ tự $4$ đỉnh theo vòng tròn của tứ giác lồi $ABCD$ (hai đường chéo là $AC, BD$; hai cặp cạnh đối là $(AB, CD)$ và $(AD, BC)$)!',
      'Khi dùng Ptolemy trong đề KHTN, nên viết kèm 5 dòng chứng minh bằng cách dựng điểm $E$ (vừa ngắn gọn vừa được chấm tối đa mọi barem!).',
    ],
    falseTriggers: [
      {
        cue: 'Gặp $M$ trên cung $BC$ của $\\triangle ABC$ nội tiếp $(O)$ rồi viết $MA \\cdot BC + MB \\cdot AC = MC \\cdot AB$ (nhầm vị trí đường chéo!)',
        whyTrap: 'Theo thứ tự $4$ đỉnh trên đường tròn $A - B - M - C$, hai đường chéo là **$AM$** và **$BC$**, nên vế một mình phải là **$MA \\cdot BC$**!',
        doInstead: 'Vẽ vòng tròn đọc tên $4$ đỉnh theo đúng chiều kim đồng hồ ($A \\to B \\to M \\to C$) để xác định đúng 2 đường chéo $AM, BC$.',
      },
    ],
    keyLemmas: [
      '\\text{BĐT Ptolemy: } AB \\cdot CD + AD \\cdot BC \\ge AC \\cdot BD \\quad (\\text{dấu "="} \\Leftrightarrow ABCD \\text{ nội tiếp})',
      '\\text{Hệ quả tam giác đều } ABC \\text{ nội tiếp } (O),\\; M \\in \\widehat{BC} \\text{ nhỏ}: \\quad MA = MB + MC',
    ],
    workedExample: {
      title: 'Chứng minh đẳng thức Ptolemy cho tứ giác nội tiếp (6 dòng thuần lớp 9)',
      problem:
        'Cho tứ giác $ABCD$ nội tiếp đường tròn $(O)$. Chứng minh $AB \\cdot CD + AD \\cdot BC = AC \\cdot BD$.',
      steps: [
        {
          expr: '\\text{Trên đường chéo } BD, \\text{ lấy điểm } E \\text{ sao cho } \\widehat{BAE} = \\widehat{CAD}',
          why: 'Dựng điểm phụ $E$ trên $BD$ (tồn tại vì $\\widehat{CAD} < \\widehat{BAD}$ khi $C, D$ theo thứ tự) để tách đường chéo $BD = BE + ED$.',
        },
        {
          expr: '\\text{Xét } \\triangle ABE \\text{ và } \\triangle ACD: \\; \\widehat{BAE} = \\widehat{CAD} \\; (\\text{cách dựng}),\\; \\widehat{ABE} = \\widehat{ACD} \\; (\\text{cùng chắn cung } AD) \\Rightarrow \\triangle ABE \\sim \\triangle ACD',
          why: 'Thu cặp tam giác đồng dạng thứ nhất (g.g).',
        },
        {
          expr: '\\Rightarrow \\frac{AB}{AC} = \\frac{BE}{CD} \\Rightarrow AB \\cdot CD = AC \\cdot BE \\quad (1)',
          why: 'Nhân chéo thu hạng tử đầu tiên của vế trái.',
        },
        {
          expr: '\\widehat{DAE} = \\widehat{DAC} + \\widehat{CAE} = \\widehat{BAE} + \\widehat{CAE} = \\widehat{BAC} \\text{ và } \\widehat{ADE} = \\widehat{ACB} \\; (\\text{cùng chắn cung } AB) \\Rightarrow \\triangle ADE \\sim \\triangle ACB',
          why: 'Thu cặp tam giác đồng dạng thứ hai (g.g) cho nửa còn lại $ED$ của đường chéo $BD$.',
        },
        {
          expr: '\\Rightarrow \\frac{AD}{AC} = \\frac{ED}{BC} \\Rightarrow AD \\cdot BC = AC \\cdot ED \\quad (2). \\text{ Cộng (1)+(2): } AB\\cdot CD + AD\\cdot BC = AC(BE + ED) = AC \\cdot BD',
          why: 'Vì $E$ nằm trên đoạn thẳng $BD$ nên $BE + ED = BD$, hoàn tất Định lý Ptolemy siêu gọn!',
        },
      ],
      finalCheck:
        'Thử với hình chữ nhật cạnh $a, b$, đường chéo $d$: $a \\cdot a + b \\cdot b = d \\cdot d \\Leftrightarrow a^2 + b^2 = d^2$ (Định lý Pytago chính là trường hợp đặc biệt của Ptolemy!).',
    },
    rubricTraps: [
      'Đọc sai thứ tự đỉnh tứ giác nội tiếp làm nhầm cặp đường chéo với cặp cạnh đối (-0,5đ).',
      'Khi chứng minh BĐT Ptolemy tổng quát (tứ giác chưa nội tiếp), quên dựng điểm $E$ sao cho $\\triangle ABE \\sim \\triangle ACD$ (cần dựng cả hai góc bằng nhau, chứ không chỉ 1 góc trên $BD$!).',
      'Quên kiểm tra dấu "=" của BĐT Ptolemy xảy ra khi nào.',
    ],
    examScaling: {
      soHaNoi:
        'Đôi khi xuất hiện ở ý 3 nâng cao yêu cầu tìm GTLN của $MB + MC$ khi $M$ chạy trên cung $BC$ của tam giác cân/đều.',
      chuyenKhtn:
        'Công cụ sắc bén cho Câu 3 Vòng 1 & Vòng 2 KHTN trong các bài cực trị độ dài và đẳng thức liên hệ $4$ điểm trên đường tròn.',
    },
    practiceHints: [
      {
        problem:
          'Cho $\\triangle ABC$ đều nội tiếp $(O; R)$ và điểm $M$ chạy trên cung nhỏ $BC$. Tìm giá trị lớn nhất của tổng $MB + MC$ theo $R$.',
        hint1: 'Áp dụng Ptolemy cho tứ giác nội tiếp $ABMC$: $MA \\cdot BC = MB \\cdot AC + MC \\cdot AB$.',
        hint2: 'Vì $AB = BC = CA$ nên rút gọn được $MB + MC = MA$, mà $MA$ là dây cung của $(O; R)$ nên $MA \\le 2R$!',
        solution:
          'Áp dụng định lý Ptolemy cho tứ giác nội tiếp $ABMC$: $MA \\cdot BC = MB \\cdot AC + MC \\cdot AB$. Vì $\\triangle ABC$ đều nên $AB = BC = CA > 0$, chia cả hai vế cho cạnh tam giác được $MB + MC = MA$. Do $MA$ là một dây cung của đường tròn $(O; R)$ nên $MA \\le 2R$. Dấu "=" xảy ra khi $MA$ là đường kính, tức $M$ là điểm chính giữa cung nhỏ $BC$. Vậy $\\max(MB + MC) = 2R$.',
        level: 'Cận Chuyên',
      },
    ],
  },

  'hh-8': {
    topicId: 'hh-8',
    targetTrack: 'khtn',
    intuition15s:
      'Với bài toán điểm cố định và cực trị hình học, đừng đoán mò trên giấy. Hãy dùng $3$ chiêu chuẩn: đoán điểm cố định ở vị trí biên/đối xứng, dùng **đối xứng trục** bẻ thẳng $MA + MB = MA + MB\' \\ge AB\'$, và áp dụng BĐT hình học (dây cung $\\le 2R$, đường vuông góc $\\le$ đường xiên).',
    whyFormulaWorks:
      'Để chứng minh đường thẳng di động $d$ luôn đi qua điểm cố định $K$, ta thường cho $d$ cắt một đường thẳng cố định $\\Delta$ tại điểm $K$ rồi chứng minh độ dài $OK$ (hay tỉ số $\\frac{KA}{KB}$) bằng một hằng số không phụ thuộc $M$ (dùng phương tích $OK \\cdot OH = R^2$ hoặc Thales!). Để giải cực trị tổng khoảng cách $MA + MB$ với $M$ chạy trên đường thẳng $\\Delta$ (với $A, B$ cùng phía $\\Delta$), lấy $B\'$ đối xứng $B$ qua $\\Delta$ thì $MB = MB\'$, nên $MA + MB = MA + MB\' \\ge AB\'$!',
    triggers: [
      'Đề hỏi "Chứng minh đường thẳng $PQ$ luôn đi qua một điểm cố định khi $M$ di chuyển trên đường thẳng $d$ cố định" → hạ $OH \\perp d$, gọi $K = PQ \\cap OH$ và chứng minh $OK \\cdot OH = R^2$ (không đổi $\\Rightarrow K$ cố định)!',
      'Đề hỏi "Tìm $M \\in d$ để $MA + MB$ đạt giá trị nhỏ nhất" ($A, B$ cùng phía $d$) → lấy ngay $B\'$ đối xứng với $B$ qua $d$, điểm $M$ tối ưu là giao của $AB\'$ với $d$!',
      'Đề hỏi "Tìm vị trí dây cung $AB$ đi qua điểm cố định $I$ trong $(O)$ có độ dài nhỏ nhất" → hạ $OH \\perp AB$: $AB = 2\\sqrt{R^2 - OH^2}$ nhỏ nhất $\\Leftrightarrow OH$ lớn nhất $\\Leftrightarrow OH = OI \\Leftrightarrow AB \\perp OI$!',
    ],
    preconditions: [
      'Khi chứng minh điểm $K$ cố định bằng cách chỉ ra $OK = \\frac{R^2}{OH}$ không đổi, PHẢI nêu rõ cả **3 yếu tố**: (1) $K$ thuộc tia $OH$ cố định; (2) độ dài $OK$ không đổi; (3) do đó $K$ là điểm cố định duy nhất!',
      'Trong cực trị hình học, BẮT BUỘC chỉ ra **vị trí cụ thể của điểm động $M$** để dấu "=" xảy ra và kiểm tra $M$ có nằm đúng trong miền đề bài cho hay không!',
    ],
    falseTriggers: [
      {
        cue: 'Chỉ chứng minh $OK = \\text{hằng số}$ mà quên chỉ ra $K$ thuộc tia cố định nào',
        whyTrap: 'Nếu chỉ có khoảng cách $OK = c$ thì $K$ có thể chạy khắp đường tròn $(O; c)$ chứ chưa cố định!',
        doInstead: 'Khẳng định rõ $K$ nằm trên tia cố định $OH$ (hoặc đoạn thẳng cố định $AB$) kết hợp độ dài không đổi.',
      },
    ],
    keyLemmas: [
      '\\text{Điểm cố định trên tia } OH: \\; OK = \\frac{R^2}{OH} = \\text{const} \\Rightarrow K \\text{ cố định}',
      '\\text{Đối xứng trục: } B\' \\text{ đối xứng } B \\text{ qua } d \\Rightarrow MA + MB = MA + MB\' \\ge AB\'',
      '\\text{Dây cung qua } I \\text{ trong } (O): \\; AB = 2\\sqrt{R^2 - OH^2} \\ge 2\\sqrt{R^2 - OI^2} \\quad (\\text{min khi } AB \\perp OI)',
    ],
    workedExample: {
      title: 'Chứng minh dây nối hai tiếp điểm luôn đi qua điểm cố định (KHTN & Sở HN)',
      problem:
        'Cho đường tròn $(O; R)$ và đường thẳng $d$ cố định không cắt $(O)$. Từ điểm $M$ di động trên $d$ kẻ hai tiếp tuyến $MA, MB$ tới $(O)$ ($A, B$ là tiếp điểm). Chứng minh dây cung $AB$ luôn đi qua một điểm cố định.',
      steps: [
        {
          expr: '\\text{Hạ } OH \\perp d \\text{ tại } H \\; (H \\text{ cố định},\\; OH > R). \\text{ Gọi } K = AB \\cap OH,\\quad E = AB \\cap OM',
          why: 'Chọn trục cố định $OH$ làm đường định vị điểm cố định $K$.',
        },
        {
          expr: 'OM \\perp AB \\text{ tại } E \\text{ (vì } OA = OB,\\; MA = MB\\text{)} \\Rightarrow \\widehat{OEM} = 90^\\circ',
          why: 'Tìm góc vuông tại $E$ để tạo cặp tam giác vuông đồng dạng với $\\triangle OHM$.',
        },
        {
          expr: '\\text{Xét } \\triangle OEK \\text{ và } \\triangle OHM: \\; \\widehat{OEK} = \\widehat{OHM} = 90^\\circ,\\; \\widehat{EOK} \\text{ chung} \\Rightarrow \\triangle OEK \\sim \\triangle OHM \\; (\\text{g.g})',
          why: 'Thu tỉ số $\\frac{OE}{OH} = \\frac{OK}{OM} \\Rightarrow OK \\cdot OH = OE \\cdot OM$.',
        },
        {
          expr: '\\text{Trong } \\triangle OAM \\text{ vuông tại } A \\text{ đường cao } AE: \\; OE \\cdot OM = OA^2 = R^2 \\Rightarrow OK \\cdot OH = R^2 \\Rightarrow OK = \\frac{R^2}{OH}',
          why: 'Vì $O, H, R$ cố định và $K$ nằm trên tia $OH$ (do $\\widehat{EOK}$ nhọn) với độ dài $OK = \\frac{R^2}{OH}$ không đổi nên $K$ là điểm cố định duy nhất!',
          warn: 'Nhớ nêu rõ "$K$ thuộc tia $OH$" (chứ không chỉ nói "$K$ thuộc đường thẳng $OH$" sẽ còn hai điểm đối xứng nhau qua $O$!).',
        },
      ],
      finalCheck:
        'Thử kéo $M$ về trùng $H$: lúc đó $AB \\perp OH$ cắt $OH$ tại đúng điểm $K$ có $OK \\cdot OH = R^2$ — trùng khít $100\\%$!',
    },
    rubricTraps: [
      'Quên khẳng định $K$ nằm trên **TIA** $OH$ (không phân biệt hai phía của $O$) (-0,25đ).',
      'Trong bài cực trị hình học, tìm được cận nhỏ nhất nhưng quên chỉ ra dấu "=" đạt khi $M$ ở vị trí nào.',
      'Lấy đối xứng qua đường thẳng $d$ khi hai điểm $A, B$ vốn đã nằm KHÁC phía $d$ (lúc đó nối thẳng $AB$ cắt $d$ là xong, không cần lấy đối xứng!).',
    ],
    examScaling: {
      soHaNoi:
        'Bài chứng minh $AB$ qua điểm cố định $K$ là câu 3 kinh điển của Sở HN những năm trước.',
      chuyenKhtn:
        'Câu 3c Vòng 2 KHTN thường kết hợp điểm cố định với cực trị diện tích/chu vi (bẻ thẳng bằng đối xứng hoặc đổi sang AM-GM).',
    },
    practiceHints: [
      {
        problem:
          'Cho điểm $I$ cố định nằm trong $(O; R)$ với $OI = d < R$. Tìm vị trí dây cung $AB$ đi qua $I$ sao cho độ dài $AB$ đạt giá trị nhỏ nhất.',
        hint1: 'Hạ $OH \\perp AB$ tại $H$, khi đó $AB = 2\\sqrt{R^2 - OH^2}$.',
        hint2: 'So sánh đường vuông góc $OH$ và đường xiên $OI$ trong $\\triangle OHI$ vuông tại $H$: $OH \\le OI$.',
        solution:
          'Hạ $OH \\perp AB$ ($H \\in AB$). Vì $OH$ là khoảng cách từ tâm đến dây $AB$ nên $H$ là trung điểm $AB$ và $AB = 2HB = 2\\sqrt{R^2 - OH^2}$. Trong $\\triangle OHI$ vuông tại $H$ (hoặc khi $H \\equiv I$) ta luôn có $OH \\le OI = d$. Do đó $AB = 2\\sqrt{R^2 - OH^2} \\ge 2\\sqrt{R^2 - d^2}$. Dấu "=" xảy ra khi $H \\equiv I$, tức dây $AB \\perp OI$ tại $I$.',
        level: 'Cận Chuyên',
      },
    ],
    linkedLab: {
      labId: 'circle',
      presetId: 'hai-tiep-tuyen-khtn',
      label: 'Kéo M quan sát dây AB trong Lab Đường tròn',
    },
  },

  'th-1': {
    topicId: 'th-1',
    targetTrack: 'khtn',
    intuition15s:
      'Nguyên lý **Dirichlet (Chuồng bồ câu)** siêu đời thường: nhốt $7$ con thỏ vào $3$ cái lồng, dù bạn cố rải đều nhất có thể ($2 - 2 - 2$) thì con thỏ thứ $7$ vẫn BẮT BUỘC phải chui vào một lồng đã có sẵn $2$ con — tạo ra ít nhất $1$ lồng có từ $3$ con trở lên! Khó nhất trong bài thi KHTN không phải là định lý, mà là **tự chế ra "cái lồng"** (chia số dư, chia hình vuông thành $4$ ô nhỏ, ghép cặp có tổng bằng $N$, hay chia tam giác)!',
    whyFormulaWorks:
      'Nếu nhốt $n$ đối tượng (thỏ) vào $k$ nhóm (lồng) với $n = kq + r$ ($1 \\le r \\le k - 1$), giả sử ngược lại mỗi lồng có nhiều nhất $q$ thỏ thì tổng số thỏ tối đa là $kq < n$ (vô lý!). Do đó tồn tại ít nhất $1$ lồng chứa từ $q + 1 = \\lceil n/k \\rceil$ thỏ trở lên. Với **Tam giác hóa đa giác lồi $n$ cạnh**, kẻ các đường chéo không cắt nhau luôn chia đa giác thành đúng $n - 2$ tam giác (vì tổng góc trong là $(n-2)\\cdot 180^\\circ$), giúp khống chế số đỉnh hoặc diện tích tam giác nhỏ nhất!',
    triggers: [
      'Đề hỏi "Chứng minh luôn tồn tại $2$ số có hiệu chia hết cho $m$" → lấy $m$ số dư $0, 1, \\dots, m - 1$ làm $m$ cái lồng; chỉ cần $m + 1$ số là chắc chắn có $2$ số cùng lồng!',
      'Đề hỏi "Chứng minh tồn tại $2$ điểm có khoảng cách $\\le d$ trong hình vuông/tam giác đều" → chia nhỏ hình lớn thành $k$ hình con đường kính đúng bằng $d$ sao cho số điểm $> k$!',
      'Đề hỏi "Trong tập $n+1$ số từ $\\{1, 2, \\dots, 2n\\}$ luôn có $2$ số nguyên tố cùng nhau / có $1$ số chia hết cho số kia" → tạo $n$ lồng cặp liên tiếp $\\{(1,2), (3,4), \\dots\\}$ hoặc $n$ lồng số lẻ $2^k \\cdot (2m+1)$!',
    ],
    preconditions: [
      'Khi trình bày Dirichlet, PHẢI chỉ rõ $3$ thứ: (1) Đâu là **Thỏ** (bao nhiêu con?); (2) Đâu là **Lồng** (bao nhiêu cái, phân chia kín không sót con thỏ nào?); (3) Hai con thỏ vào cùng $1$ lồng thì suy ra được tính chất gì đề bài cần!',
      'Khi chia hình (hình vuông, tam giác) thành $k$ miền con, phải kiểm tra **biên chung** giữa hai miền và tính chính xác đường kính (khoảng cách lớn nhất giữa $2$ điểm) của mỗi miền con!',
    ],
    falseTriggers: [
      {
        cue: 'Chia hình vuông cạnh $1$ thành $4$ hình vuông nhỏ cạnh $\\frac{1}{2}$ rồi kết luận khoảng cách giữa $2$ điểm trong cùng ô nhỏ $\\le \\frac{1}{2}$',
        whyTrap: 'Khoảng cách xa nhất trong hình vuông cạnh $\\frac{1}{2}$ là ĐƯỜNG CHÉO $\\frac{\\sqrt{2}}{2} \\approx 0{,}707 > \\frac{1}{2}$, KHÔNG phải cạnh $\\frac{1}{2}$!',
        doInstead: 'Luôn dùng đường chéo của hình vuông con ($\\frac{a\\sqrt{2}}{2}$) hoặc cạnh của tam giác đều con ($\\frac{a}{2}$) làm chặn trên khoảng cách!',
      },
    ],
    keyLemmas: [
      '\\text{Dirichlet tổng quát: } n \\text{ thỏ vào } k \\text{ lồng} \\Rightarrow \\exists\\text{ lồng chứa } \\ge \\left\\lceil \\frac{n}{k} \\right\\rceil \\text{ thỏ}',
      '\\text{Chia lồng lẻ–lũy thừa 2: Mọi số } x \\in \\{1..2n\\} \\text{ viết duy nhất dạng } 2^t \\cdot m \\text{ với } m \\text{ lẻ} \\in \\{1, 3, \\dots, 2n-1\\}',
      '\\text{Tam giác hóa: Đa giác lồi } n \\text{ cạnh chia được thành đúng } n - 2 \\text{ tam giác bởi } n - 3 \\text{ đường chéo không cắt nhau}',
    ],
    workedExample: {
      title: 'Tự tạo lồng số lẻ cho bài toán chọn n + 1 số từ 1 đến 2n (KHTN Vòng 1)',
      problem:
        'Chọn bất kỳ $n + 1$ số nguyên phân biệt từ tập $S = \\{1, 2, 3, \\dots, 2n\\}$. Chứng minh luôn tồn tại ít nhất $2$ số trong các số đã chọn sao cho số này chia hết cho số kia.',
      steps: [
        {
          expr: '\\text{Mỗi số } x \\in S \\text{ đều viết được duy nhất dưới dạng } x = 2^k \\cdot m \\text{ với } k \\in \\mathbb{N} \\text{ và } m \\text{ là số lẻ } (1 \\le m \\le 2n - 1)',
          why: 'Tách sạch thừa số $2$ ra khỏi mỗi số để gom các số có cùng "phần lẻ $m$" vào chung một lồng!',
        },
        {
          expr: '\\text{Số lượng các số lẻ từ } 1 \\text{ đến } 2n - 1 \\text{ là đúng } n \\text{ số: } \\{1, 3, 5, \\dots, 2n - 1\\} \\Rightarrow \\text{có đúng } n \\text{ cái lồng}',
          why: 'Đếm chính xác số lồng bằng $n$, ít hơn số thỏ ($n + 1$ số được chọn)!',
        },
        {
          expr: '\\text{Theo nguyên lý Dirichlet, khi xếp } n + 1 \\text{ số vào } n \\text{ lồng phần lẻ, chắc chắn có ít nhất } 2 \\text{ số cùng chung một phần lẻ } m',
          why: 'Gọi hai số đó là $a = 2^{k_1} \\cdot m$ và $b = 2^{k_2} \\cdot m$ với $k_1 < k_2$ (vì $a \\ne b$).',
        },
        {
          expr: '\\frac{b}{a} = \\frac{2^{k_2} \\cdot m}{2^{k_1} \\cdot m} = 2^{k_2 - k_1} \\in \\mathbb{N}^* \\Rightarrow a \\mid b',
          why: 'Số có số mũ của $2$ lớn hơn chắc chắn chia hết cho số có số mũ nhỏ hơn! Hoàn tất chứng minh cực kỳ thanh thoát.',
        },
      ],
      finalCheck:
        'Thử $n = 3$ ($S = \\{1,2,3,4,5,6\\}$): $3$ lồng là $\\{1,2,4\\}, \\{3,6\\}, \\{5\\}$. Chọn $4$ số bất kỳ chắc chắn có $2$ số rơi chung lồng và chia hết cho nhau!',
    },
    rubricTraps: [
      'Tính nhầm đường kính của hình vuông con thành độ dài cạnh thay vì đường chéo $a\\sqrt{2}$ (-0,5đ).',
      'Chia lồng bị bỏ sót trường hợp (ví dụ quên lồng số dư $0$).',
      'Quên khẳng định hai số được chọn là PHÂN BIỆT nên $k_1 \\ne k_2$.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trực tiếp ở đề công lập Sở HN.',
      chuyenKhtn:
        'Bài mở màn truyền thống của Câu IV Tổ hợp Vòng 1 KHTN — rèn kỹ năng "chế lồng" (số dư, phần lẻ, chia lưới hình học) là ăn chắc điểm.',
    },
    practiceHints: [
      {
        problem:
          'Cho $5$ điểm bất kỳ nằm bên trong (hoặc trên cạnh) một hình vuông cạnh $2$. Chứng minh luôn tồn tại $2$ điểm có khoảng cách không vượt quá $\\sqrt{2}$.',
        hint1: 'Chia hình vuông cạnh $2$ bằng $2$ đường trung bình thành $4$ hình vuông nhỏ cạnh $1$.',
        hint2: 'Có $5$ điểm (thỏ) rơi vào $4$ hình vuông nhỏ (lồng); tính đường chéo của hình vuông cạnh $1$!',
        solution:
          'Nối trung điểm các cặp cạnh đối của hình vuông cạnh $2$ để chia nó thành $4$ hình vuông nhỏ cạnh bằng $1$. Có $5$ điểm nằm trong $4$ hình vuông nhỏ này, nên theo nguyên lý Dirichlet tồn tại ít nhất $1$ hình vuông nhỏ chứa từ $2$ điểm trở lên. Khoảng cách giữa $2$ điểm bất kỳ trong hình vuông cạnh $1$ không vượt quá độ dài đường chéo của nó là $\\sqrt{1^2 + 1^2} = \\sqrt{2}$.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'combinatorics',
      presetId: 'dirichlet-chia-het',
      label: 'Thử nghiệm Rải Thỏ & Lồng trong Lab Tổ hợp',
    },
  },

  'th-2': {
    topicId: 'th-2',
    targetTrack: 'khtn',
    intuition15s:
      '**Bất biến (Invariant)** là đại lượng không đổi (hoặc giữ nguyên số dư mod $2$, mod $3$) qua mọi phép biến đổi. Nếu trạng thái đầu và đích khác giá trị bất biến thì không thể chuyển hóa; kinh điển nhất là tô màu bàn cờ Đen–Trắng để chứng minh hiệu $(\\text{Đen} - \\text{Trắng})$ bất biến khi lát Domino $1 \\times 2$.',
    whyFormulaWorks:
      'Khi mỗi thao tác hợp lệ đều bảo toàn một đại lượng $I$ (ví dụ tổng các số theo mod $2$, tích dấu $(+1)/(-1)$, hoặc hiệu số ô Đen trừ số ô Trắng trên bàn cờ), thì mọi trạng thái có thể đạt được đều phải có cùng giá trị $I = I_{\\text{đầu}}$. Chỉ cần kiểm tra $I_{\\text{đích}} \\ne I_{\\text{đầu}}$ là ta kết thúc chứng minh "không thể xảy ra" trong đúng vài dòng!',
    triggers: [
      'Đề cho bảng số hoặc dãy số, mỗi bước xóa $2$ số $a, b$ thay bằng $|a - b|$ hoặc $a + b - 1$, hỏi số cuối cùng có thể là $k$ hay không → tìm ngay **bất biến tổng chẵn lẻ** ($a + b \\equiv |a - b| \\pmod 2$) hoặc **bất biến $(a-1)(b-1)$**!',
      'Đề hỏi có thể lát kín bàn cờ $n \\times n$ (bị khoét góc) bằng quân Domino $1 \\times 2$ hay quân chữ T / L kích thước $1 \\times 3$ không → bật ngay **Tô màu bàn cờ Đen–Trắng** (cho Domino $1 \\times 2$) hoặc **Tô $3$ màu chéo $(r+c) \\bmod 3$** (cho thanh $1 \\times 3$)!',
      'Đề cho mỗi bước đổi dấu đồng thời một hàng/cột hoặc cộng $1$ vào hai ô kề nhau trên bảng → dùng **tích các số** hoặc **hiệu tổng ô Đen trừ tổng ô Trắng**!',
    ],
    preconditions: [
      'Chứng minh bất biến chỉ có giá trị cho chiều **KHÔNG THỂ** ($I_{\\text{đầu}} \\ne I_{\\text{đích}}$). Nếu $I_{\\text{đầu}} = I_{\\text{đích}}$ thì đó mới chỉ là điều kiện cần — muốn khẳng định "CÓ THỂ" phải **chỉ ra một cách thực hiện / cách lát cụ thể**!',
    ],
    falseTriggers: [
      {
        cue: 'Thấy bàn cờ $5 \\times 5$ mất $1$ góc Đen còn $12$ Đen, $12$ Trắng (bằng nhau) rồi kết luận ngay "lát được" mà không chỉ ra cách lát (hoặc tương tự với trường hợp mất $2$ ô khác màu nhưng làm cô lập $1$ ô góc!)',
        whyTrap: 'Số Đen = số Trắng chỉ là điều kiện CẦN, chưa phải điều kiện ĐỦ!',
        doInstead: 'Nếu kết luận "lát được", vẽ nhanh sơ đồ lát cụ thể bằng chữ số hoặc chia hình chữ nhật chẵn; nếu kết luận "không lát được", chỉ rõ bất biến bị lệch!',
      },
    ],
    keyLemmas: [
      '\\text{Bất biến chẵn lẻ: } a + b \\equiv |a - b| \\pmod 2',
      '\\text{Bất biến bàn cờ Domino } 1 \\times 2: \\quad (\\text{Số ô Đen} - \\text{Số ô Trắng}) = \\text{const}',
      '\\text{Bất biến tô 3 màu } (r+c) \\bmod 3: \\text{ Mọi thanh } 1 \\times 3 \\text{ luôn phủ đúng 1 ô mỗi màu } 0, 1, 2',
    ],
    workedExample: {
      title: 'Bất biến chẵn lẻ xóa 2 số trên bảng & Tô màu bàn cờ (KHTN)',
      problem:
        'Trên bảng viết $2025$ số nguyên $1, 2, 3, \\dots, 2025$. Mỗi bước ta xóa hai số bất kỳ $a, b$ và viết thêm số $|a - b|$ lên bảng. Sau $2024$ bước trên bảng còn lại đúng $1$ số. Hỏi số cuối cùng đó có thể bằng $0$ được không?',
      steps: [
        {
          expr: '\\text{Gọi } S \\text{ là tổng tất cả các số hiện có trên bảng. Lúc đầu: } S_0 = 1 + 2 + \\dots + 2025 = \\frac{2025 \\cdot 2026}{2} = 2025 \\cdot 1013',
          why: 'Chọn đại lượng bất biến là **tính chẵn lẻ của tổng $S$** và tính $S_0$ lúc xuất phát.',
        },
        {
          expr: '2025 \\text{ lẻ và } 1013 \\text{ lẻ} \\Rightarrow S_0 \\text{ là số LẺ } (S_0 \\equiv 1 \\pmod 2)',
          why: 'Xác định giá trị bất biến ban đầu: $S_0$ lẻ.',
        },
        {
          expr: '\\text{Sau mỗi bước xóa } a, b \\text{ và thêm } |a - b|, \\text{ tổng mới là } S\' = S - (a + b) + |a - b| = S - 2\\min(a, b)',
          why: 'Chứng minh đại số siêu gọn không cần chia trường hợp lớn bé: $a + b - |a - b| = 2\\min(a, b)$ luôn là số CHẴN!',
          warn: 'Hằng đẳng thức $(a + b) - |a - b| = 2\\min(a, b)$ giúp bước chứng minh bất biến sạch đẹp chỉ 1 dòng!',
        },
        {
          expr: 'S\' \\equiv S \\pmod 2 \\Rightarrow \\text{Số cuối cùng còn lại trên bảng phải là số LẺ, nên KHÔNG THỂ bằng } 0 \\; (\\text{số chẵn})!',
          why: 'So sánh bất biến trạng thái cuối ($0$ chẵn) với trạng thái đầu ($S_0$ lẻ) để kết luận dứt khoát.',
        },
      ],
      finalCheck:
        'Thử cỡ nhỏ $n = 5$ ($1,2,3,4,5$ có tổng $15$ lẻ): $|5-4|=1, |3-2|=1, |1-1|=0, |1-0|=1$ (luôn ra số lẻ, không thể ra $0$!).',
    },
    rubricTraps: [
      'Không chứng minh đại lượng bất biến giữ nguyên sau MỌI thao tác (chỉ kiểm tra trên 1 ví dụ cụ thể) (-0,5đ).',
      'Tính nhầm tính chẵn lẻ của tổng $1 + 2 + \\dots + n = \\frac{n(n+1)}{2}$.',
      'Dùng bất biến để chứng minh chiều "CÓ THỂ" thay vì chỉ ra cách xây dựng cụ thể.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Chủ đề cực kỳ phổ biến ở Câu IV Vòng 1 & Vòng 2 KHTN: gặp bài trò chơi biến đổi bảng số hay lát hình bàn cờ là nghĩ ngay Bất biến & Tô màu!',
    },
    practiceHints: [
      {
        problem:
          'Một bàn cờ $8 \\times 8$ bị cắt mất $2$ ô ở hai góc đối diện nhau (góc trên-trái và góc dưới-phải). Chứng minh không thể lát kín $62$ ô còn lại bằng $31$ quân Domino $1 \\times 2$.',
        hint1: 'Tô màu bàn cờ $8 \\times 8$ xen kẽ Đen – Trắng như bàn cờ vua ($32$ Đen, $32$ Trắng).',
        hint2: 'Hai ô góc đối diện $(1,1)$ và $(8,8)$ có cùng màu Đen! Đếm số ô Đen và ô Trắng còn lại sau khi cắt.',
        solution:
          'Tô màu bàn cờ $8 \\times 8$ xen kẽ Đen – Trắng (ô $(r, c)$ tô Đen nếu $r + c$ chẵn, tô Trắng nếu $r + c$ lẻ). Ban đầu có $32$ ô Đen và $32$ ô Trắng. Hai ô góc đối diện $(1,1)$ và $(8,8)$ đều có tổng tọa độ chẵn nên cùng màu Đen. Sau khi cắt bỏ chúng, bàn cờ còn $30$ ô Đen và $32$ ô Trắng. Tuy nhiên, mỗi quân Domino $1 \\times 2$ luôn che đúng $1$ ô Đen và $1$ ô Trắng, nên $31$ quân Domino chỉ che được đúng $31$ ô Đen và $31$ ô Trắng (mâu thuẫn với $30$ Đen, $32$ Trắng). Vậy không thể lát kín!',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'combinatorics',
      presetId: 'ban-co-mat-2-goc',
      label: 'Tự tay thử lát Domino trên bàn cờ mất 2 góc trong Lab Tổ hợp',
    },
  },

  'th-3': {
    topicId: 'th-3',
    targetTrack: 'khtn',
    intuition15s:
      'Trên một bảng ô vuông $n \\times n$ điền đầy các số thực mà đề bắt chứng minh "tất cả các số đều bằng nhau" hay "tồn tại hai ô kề nhau chênh nhau ít nhất $d$", bí kíp **Nguyên lý Cực hạn** cực đơn giản: hãy **túm cổ ô có số LỚN NHẤT $M$ (hoặc NHỎ NHẤT $m$)** trên bảng! Tại ô lớn nhất $M$, mọi ô hàng xóm xung quanh nó đều $\\le M$ — chỉ cần lắp điều kiện đề bài vào đúng ô $M$ là toàn bộ bảng tự sụp đổ theo dây chuyền!',
    whyFormulaWorks:
      'Mọi tập hợp hữu hạn các số thực đều có **phần tử lớn nhất $M$** và **phần tử nhỏ nhất $m$**. Nếu đề cho mỗi ô bằng trung bình cộng của các ô kề nó ($x = \\frac{x_1 + \\dots + x_k}{k}$), thì tại ô lớn nhất $M$, vì mọi $x_i \\le M$ nên trung bình cộng chỉ có thể bằng $M$ khi TẤT CẢ các ô hàng xóm của nó cũng bằng $M$! Loang dần ra toàn bảng suy ra mọi ô đều bằng $M$!',
    triggers: [
      'Đề cho bảng $n \\times n$ (hoặc đồ thị/vòng tròn) mà mỗi số bằng trung bình cộng / nhỏ hơn hoặc bằng trung bình cộng các ô kề → xét ngay **ô lớn nhất $M$** để chứng minh lan truyền mọi ô bằng nhau!',
      'Đề cho bảng $n \\times n$ điền các số từ $1$ đến $n^2$, chứng minh tồn tại $2$ ô kề nhau có hiệu $\\ge n$ → xét **hàng hoặc cột chứa số lớn nhất $M$** (hoặc chọn số $k$ lớn nhất sao cho tập các ô $\\le k$ chưa chiếm đủ cả hàng lẫn cột)!',
      'Đề hình học tổ hợp có hữu hạn điểm, yêu cầu chứng minh tồn tại tam giác không chứa điểm nào bên trong → chọn **tam giác có diện tích NHỎ NHẤT dương**!',
    ],
    preconditions: [
      'Phải khẳng định tập đối tượng đang xét là **HỮU HẠN** (và khác rỗng) trước khi tuyên bố tồn tại phần tử lớn nhất / nhỏ nhất!',
      'Trong bước lan truyền từ ô lớn nhất $M$ ra toàn bảng, cần giải thích rõ vì sao từ một ô bất kỳ trên bảng $n \\times n$ luôn đi sang được mọi ô khác qua chuỗi các ô kề cạnh (tính liên thông của bảng).',
    ],
    falseTriggers: [
      {
        cue: 'Chọn ô lớn nhất $M$ cho một tập vô hạn (ví dụ tập số thực trong khoảng mở $(0; 1)$)',
        whyTrap: 'Khoảng mở $(0; 1)$ KHÔNG có số lớn nhất! Nguyên lý cực hạn chỉ đảm bảo tồn tại Max/Min cho tập **hữu hạn** (hoặc tập con của $\\mathbb{N}$ đối với Min)!',
        doInstead: 'Kiểm tra kỹ tính hữu hạn của số ô / số cấu hình trước khi gọi phần tử cực hạn.',
      },
    ],
    keyLemmas: [
      '\\text{Mọi tập hữu hạn khác rỗng đều có } M = \\max \\text{ và } m = \\min',
      '\\text{Lan truyền cực hạn: } M = \\frac{x_1 + \\dots + x_k}{k} \\text{ với } x_i \\le M \\Rightarrow x_1 = x_2 = \\dots = x_k = M',
    ],
    workedExample: {
      title: 'Nguyên lý Cực hạn chứng minh mọi số trên bảng n × n bằng nhau (KHTN)',
      problem:
        'Trên các ô của bảng vuông $n \\times n$ viết các số thực sao cho mỗi số bằng trung bình cộng của các số ở các ô chung cạnh với nó. Chứng minh tất cả các số trên bảng đều bằng nhau.',
      steps: [
        {
          expr: '\\text{Vì bảng có hữu hạn } n^2 \\text{ ô nên tồn tại số lớn nhất } M \\text{ trên bảng, đặt tại ô } A',
          why: 'Xác lập sự tồn tại của phần tử cực đại $M$ dựa trên tính hữu hạn của bảng.',
        },
        {
          expr: '\\text{Gọi các ô chung cạnh với } A \\text{ ghi các số } x_1, x_2, \\dots, x_k \\; (k \\in \\{2, 3, 4\\}). \\text{ Theo giả thiết: } M = \\frac{x_1 + \\dots + x_k}{k}',
          why: 'Áp dụng điều kiện trung bình cộng tại chính ô đạt cực đại $A$.',
        },
        {
          expr: '\\text{Do } M \\text{ lớn nhất nên } x_i \\le M \\; (\\forall i = 1..k) \\Rightarrow \\frac{x_1 + \\dots + x_k}{k} \\le \\frac{kM}{k} = M',
          why: 'Đánh giá chiều $\\le M$: dấu "=" chỉ xảy ra khi $x_1 = x_2 = \\dots = x_k = M$!',
        },
        {
          expr: '\\text{Lặp lại lập luận trên cho từng ô kề với } A, \\text{ do bảng } n \\times n \\text{ liên thông (mọi ô đều nối được với } A \\text{ qua dãy ô chung cạnh)} \\Rightarrow \\text{mọi ô đều bằng } M',
          why: 'Lan truyền giá trị $M$ sang toàn bộ $n^2$ ô trên bảng để hoàn tất chứng minh!',
        },
      ],
      finalCheck:
        'Chú ý: chỉ cần giả thiết yếu hơn là "mỗi ô $\\le$ trung bình cộng các ô kề" thì kết luận vẫn y hệt (vì $M \\le \\frac{\\sum x_i}{k} \\le M$ vẫn ép mọi $x_i = M$)!',
    },
    rubricTraps: [
      'Quên khẳng định tập đối tượng hữu hạn trước khi gọi Max/Min (-0,25đ).',
      'Chỉ chứng minh các ô kề $A$ bằng $M$ mà quên câu lập luận lan truyền ra toàn bộ bảng liên thông.',
      'Áp dụng sai cho tập vô hạn không có cực trị.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Kỹ thuật cốt lõi của Câu IV Tổ hợp Vòng 2 KHTN: cực kỳ sắc bén cho cả bảng số, đồ thị lẫn hình học tổ hợp.',
    },
    practiceHints: [
      {
        problem:
          'Trên một vòng tròn ghi $10$ số thực sao cho mỗi số bằng $\\frac{1}{2}$ tổng hai số đứng kề nó. Chứng minh cả $10$ số đều bằng nhau.',
        hint1: 'Chọn số lớn nhất $M$ trong $10$ số trên vòng tròn.',
        hint2: 'Từ $M = \\frac{x + y}{2}$ với $x \\le M, y \\le M$ suy ra $x = y = M$, rồi lan hết $10$ vị trí quanh vòng tròn!',
        solution:
          'Vì chỉ có $10$ số (hữu hạn) nên tồn tại số lớn nhất $M$. Gọi hai số đứng kề $M$ là $x, y$. Ta có $x \\le M$ và $y \\le M$, mà $M = \\frac{x + y}{2} \\le \\frac{M + M}{2} = M$. Dấu "=" xảy ra nên bắt buộc $x = y = M$. Tiếp tục xét sang các số kề tiếp theo dọc theo vòng tròn, sau hữu hạn bước ta suy ra cả $10$ số đều bằng $M$.',
        level: 'KHTN',
      },
    ],
  },

  'th-4': {
    topicId: 'th-4',
    targetTrack: 'khtn',
    intuition15s:
      '**Đếm bằng hai cách** tính cùng một tổng theo hàng ngang và theo cột dọc để tạo phương trình hoặc bất đẳng thức chặt. Còn khi vẽ $n$ đường thẳng tổng quát chia mặt phẳng, đường thứ $k$ cắt $k - 1$ đường cũ tại $k - 1$ điểm nên sinh thêm đúng $k$ miền mới.',
    whyFormulaWorks:
      'Với bảng $0 - 1$ (đánh dấu mối quan hệ giữa tập $A$ ở hàng và tập $B$ ở cột), tổng số dấu $1$ đếm theo hàng bằng $\\sum_{i \\in A} d(i)$ và đếm theo cột bằng $\\sum_{j \\in B} d(j)$. Đặc biệt khi đếm số cặp cùng chọn $1$ cột (chữ V), ta thu ngay công thức Cauchy-Schwarz rời rạc cho bảng nhị phân! Với bài chia mặt phẳng: lúc đầu có $S_0 = 1$ miền; thêm đường thứ $k$ tăng thêm đúng $k$ miền nên $S_n = 1 + (1 + 2 + \\dots + n) = 1 + \\frac{n(n+1)}{2}$.',
    triggers: [
      'Đề cho $m$ học sinh giải $n$ bài toán (hoặc $m$ đội tham gia $n$ câu lạc bộ) biết mỗi học sinh làm ít nhất $a$ bài, hỏi số người tối thiểu cùng làm một bài → lập bảng $0 - 1$ rồi **Đếm số ô "1" bằng hai cách** (theo hàng và theo cột)!',
      'Đề cho $2$ học sinh bất kỳ có tối đa $1$ bài giải chung → **Đếm số cặp số 1 trên cùng một cột** theo hai cách: $\\sum_{\\text{cột } j} \\binom{c_j}{2} \\le \\binom{m}{2}$!',
      'Đề hỏi số miền tối đa khi cắt mặt phẳng bởi $n$ đường thẳng (hoặc $n$ đường tròn) → lập hệ thức truy hồi $S_k = S_{k-1} + \\text{số miền tăng thêm}$!',
    ],
    preconditions: [
      'Trong đếm bằng hai cách, xác định thật rõ **tập cặp $(a, b)$ cần đếm** (ví dụ "đếm số cặp (học sinh $i$, bài toán $j$) sao cho $i$ giải được $j$").',
      'Trong chia miền bằng $n$ đường thẳng, để đạt số miền tối đa phải chỉ rõ điều kiện vị trí tổng quát: không có $2$ đường song song và không có $3$ đường đồng quy.',
    ],
    falseTriggers: [
      {
        cue: 'Tính số miền tối đa tạo bởi $n$ đường thẳng là $2^n$ (nhìn nhầm từ $n = 1 \\to 2, n = 2 \\to 4$)',
        whyTrap: 'Ngay tại $n = 3$, $3$ đường thẳng chỉ tạo tối đa **$7$ miền** (thiếu $1$ miền so với $2^3 = 8$)!',
        doInstead: 'Dùng công thức truy hồi chuẩn $S_n = 1 + \\frac{n(n+1)}{2}$ (kiểm: $n=1 \\to 2, n=2 \\to 4, n=3 \\to 7, n=4 \\to 11$).',
      },
    ],
    keyLemmas: [
      '\\text{Đếm bảng nhị phân: } \\sum_{\\text{hàng } i} r_i = \\sum_{\\text{cột } j} c_j',
      '\\text{Số miền tối đa bởi } n \\text{ đường thẳng: } S_n = 1 + \\frac{n(n + 1)}{2}',
      '\\text{Số miền tối đa bởi } n \\text{ đường tròn: } C_n = n^2 - n + 2 \\quad (n \\ge 1)',
    ],
    workedExample: {
      title: 'Đếm bằng hai cách cặp (Học sinh, Bài toán) chuẩn Câu IV KHTN',
      problem:
        'Trong một kỳ thi có $20$ thí sinh giải $6$ bài toán. Biết rằng mỗi bài toán có ít nhất $14$ thí sinh giải được. Chứng minh tồn tại ít nhất $1$ thí sinh giải được từ $5$ bài toán trở lên.',
      steps: [
        {
          expr: '\\text{Lập bảng } 20 \\times 6 \\text{ (20 hàng ứng với 20 thí sinh, 6 cột ứng với 6 bài toán), điền số } 1 \\text{ nếu thí sinh } i \\text{ giải được bài } j',
          why: 'Mô hình hóa trực quan bằng bảng $0 - 1$ để đếm tổng số dấu $1$ (gọi là $T$) theo hai chiều.',
        },
        {
          expr: '\\text{Cách 1 (Đếm theo cột): Mỗi cột có ít nhất } 14 \\text{ số } 1 \\Rightarrow T \\ge 6 \\cdot 14 = 84',
          why: 'Thu chặn dưới của $T$ từ giả thiết về từng bài toán.',
        },
        {
          expr: '\\text{Cách 2 (Đếm theo hàng — phản chứng): Giả sử mọi thí sinh đều giải tối đa } 4 \\text{ bài} \\Rightarrow T \\le 20 \\cdot 4 = 80',
          why: 'Thu chặn trên của $T$ bằng cách cộng từng hàng.',
        },
        {
          expr: '84 \\le T \\le 80 \\text{ (vô lý!)} \\Rightarrow \\text{Phải tồn tại ít nhất 1 thí sinh giải được } \\ge 5 \\text{ bài}',
          why: 'Hai cách đếm cùng một đại lượng $T$ va chạm tạo mâu thuẫn tuyệt đối, chốt gọn bài toán trong 4 bước!',
        },
      ],
      finalCheck:
        'Kiểm tra biên: nếu $20$ người mỗi người giải $4$ bài thì tổng điểm tích cực nhất là $80 < 84$, dư ra $4$ dấu $1$ buộc phải phân bổ vào các hàng tạo hàng $\\ge 5$!',
    },
    rubricTraps: [
      'Không định nghĩa rõ đại lượng $T$ đang được đếm theo hai cách.',
      'Nhầm công thức số miền của $n$ đường thẳng thành $2^n$ hoặc quên $+1$ miền gốc ban đầu.',
      'Khi dùng đếm cặp $\\binom{c_j}{2} = \\frac{c_j(c_j - 1)}{2}$, quên điều kiện $c_j \\ge 1$ hoặc nhầm hệ số $\\frac{1}{2}$.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trực tiếp ở Sở HN.',
      chuyenKhtn:
        'Phương pháp mạnh nhất và phổ biến nhất trong Câu IV Tổ hợp Vòng 1 & Vòng 2 KHTN — đặc biệt khi kết hợp với bất đẳng thức Cauchy-Schwarz rời rạc.',
    },
    practiceHints: [
      {
        problem:
          'Vẽ $10$ đường thẳng trên mặt phẳng sao cho không có $2$ đường nào song song và không có $3$ đường nào đồng quy. Hỏi mặt phẳng bị chia thành bao nhiêu miền?',
        hint1: 'Đường thứ $k$ cắt $k - 1$ đường trước đó tại $k - 1$ giao điểm nên nó bị chia thành $k$ đoạn/tia, tạo thêm đúng $k$ miền mới.',
        hint2: 'Tính $S_{10} = 1 + (1 + 2 + \\dots + 10) = 1 + \\frac{10 \\cdot 11}{2}$.',
        solution:
          'Ban đầu khi chưa vẽ đường nào có $S_0 = 1$ miền. Đường thẳng thứ $k$ cắt $k - 1$ đường đã có tại $k - 1$ điểm phân biệt (vì không song song và không đồng quy $3$ đường), chia đường thẳng thứ $k$ thành $k$ phần và mỗi phần cắt đôi $1$ miền cũ, làm tăng thêm đúng $k$ miền. Do đó $S_{10} = 1 + (1 + 2 + \\dots + 10) = 1 + 55 = 56$ miền.',
        level: 'KHTN',
      },
    ],
  },

  'th-7': {
    topicId: 'th-7',
    targetTrack: 'khtn',
    intuition15s:
      '**Đơn biến (Monovariant)** là "người anh em" của Bất biến: thay vì đứng yên, nó **LUÔN TĂNG NGẶT (hoặc LUÔN GIẢM NGẶT)** sau mỗi bước — giống như đồng hồ cát chảy dần về $0$ nên quá trình BẮT BUỘC phải dừng lại sau hữu hạn bước! Còn **Chiến thuật Trò chơi hai người** có $2$ vũ khí siêu đẹp: (1) **Chiến thuật đối xứng** (người đi sau bắt chước đối xứng tâm nước đi của người đi trước để luôn còn nước đi!); (2) **Phân loại Trạng thái Thắng (W) / Thua (L)** đi lùi từ đích!',
    whyFormulaWorks:
      'Nếu một đại lượng nguyên không âm $M \\in \\mathbb{N}$ giảm ít nhất $1$ đơn vị sau mỗi thao tác ($M_{\\text{sau}} \\le M_{\\text{trước}} - 1$), thì quá trình không thể kéo dài quá $M_0$ bước (vì không thể vượt xuống dưới $0$)! Trong trò chơi đối kháng hai người (như bốc sỏi Nim hay đặt xu lên bàn tròn): trạng thái đích $0$ là trạng thái Thua (L); mọi trạng thái có thể đẩy đối thủ về $1$ trạng thái L là trạng thái Thắng (W); mọi trạng thái chỉ đẩy được sang W là trạng thái L!',
    triggers: [
      'Đề hỏi "Chứng minh quá trình biến đổi trên bảng số / dãy số chắc chắn DỪNG LẠI sau hữu hạn bước" → thiết kế ngay một **Đơn biến** nguyên dương luôn giảm ngặt (như tổng các số, tổng bình phương, hay số cặp nghịch thế)!',
      'Đề cho hai bạn An và Bình lần lượt đặt đồng xu giống nhau lên bàn tròn (hoặc hình chữ nhật) không chồng lên nhau, ai không đặt được nữa là thua → bật ngay **Chiến thuật đối xứng tâm**: người đi đầu đặt $1$ xu đúng TÂM bàn, sau đó cứ người đi sau đặt đâu thì người đi đầu đặt đối xứng qua tâm!',
      'Đề cho trò chơi bốc từ $1$ đến $k$ viên sỏi từ đống $N$ viên, ai bốc viên cuối là thắng → đánh dấu các mốc bội của $(k + 1)$ là trạng thái Thua (L)!',
    ],
    preconditions: [
      'Trong chiến thuật đối xứng của trò chơi hình học, BẮT BUỘC chứng minh $2$ ý: (1) Ô/vị trí đối xứng luôn nằm trong bàn và còn trống; (2) Hai vị trí đối xứng nhau KHÔNG chồng lấn lên nhau (nên cần người đi đầu chiếm trước đúng tâm bàn!).',
      'Khi dùng Đơn biến để chứng minh quá trình dừng, PHẢI chỉ ra $2$ điều: (1) Đơn biến chỉ nhận hữu hạn giá trị (ví dụ số nguyên không âm); (2) Mỗi bước nó giảm (hoặc tăng) NGẶT!',
    ],
    falseTriggers: [
      {
        cue: 'Dùng đơn biến là số thực dương giảm dần (ví dụ $x \\to \\frac{x}{2}$) rồi kết luận quá trình phải dừng sau hữu hạn bước',
        whyTrap: 'Dãy $1, \\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\dots$ giảm ngặt mãi mãi nhưng KHÔNG BAO GIỜ dừng!',
        doInstead: 'Đơn biến để chứng minh dừng bắt buộc phải là **số nguyên không âm** (hoặc giảm ít nhất một hằng số dương cố định $\\varepsilon > 0$, hoặc chỉ có hữu hạn trạng thái)!',
      },
    ],
    keyLemmas: [
      '\\text{Đơn biến dừng: } M \\in \\mathbb{N} \\text{ và } M_{\\text{sau}} < M_{\\text{trước}} \\Rightarrow \\text{dừng sau tối đa } M_0 \\text{ bước}',
      '\\text{Trò chơi bốc } 1..k \\text{ viên sỏi: Trạng thái Thua (L) là các bội của } (k + 1)',
      '\\text{Chiến thuật đối xứng: Nước 1 chiếm tâm } O \\rightarrow \\text{ mọi nước sau đi đối xứng qua } O',
    ],
    workedExample: {
      title: 'Trò chơi bốc sỏi & Phân tích trạng thái Thắng – Thua (KHTN)',
      problem:
        'Có một đống gồm $2026$ viên sỏi. Hai bạn An và Bình chơi lần lượt (An đi trước), mỗi lượt được bốc từ $1$ đến $4$ viên sỏi. Ai bốc được viên sỏi cuối cùng là người thắng. Hỏi ai có chiến thuật chắc chắn thắng và trình bày chiến thuật đó?',
      steps: [
        {
          expr: '\\text{Chia } 2026 \\text{ cho } (1 + 4) = 5: \\quad 2026 = 5 \\cdot 405 + 1 \\; (\\text{dư } 1 \\ne 0)',
          why: 'Xác định chu kỳ bất biến trò chơi là $k + 1 = 5$: vì từ số dư $0$, dù đối thủ bốc $x \\in \\{1, 2, 3, 4\\}$ thì ta luôn bốc bù $5 - x \\in \\{1, 2, 3, 4\\}$ để giữ nguyên bội của $5$!',
        },
        {
          expr: '\\text{Kết luận: An (người đi trước) có chiến thuật chắc chắn thắng.}',
          why: 'Vì $2026$ không chia hết cho $5$ nên trạng thái xuất phát là trạng thái Thắng (W).',
        },
        {
          expr: '\\text{Nước 1: An bốc đúng } 1 \\text{ viên, để lại cho Bình } 2025 = 5 \\cdot 405 \\text{ viên (bội của 5)}',
          why: 'Đẩy ngay đối thủ vào trạng thái Thua (L) đầu tiên.',
        },
        {
          expr: '\\text{Mọi lượt sau: Nếu Bình bốc } x \\in \\{1, 2, 3, 4\\} \\text{ viên, An luôn bốc bù } (5 - x) \\in \\{1, 2, 3, 4\\} \\text{ viên}',
          why: 'Sau mỗi cặp lượt đi, tổng số sỏi giảm đúng $5$ viên nên số sỏi còn lại sau lượt của An luôn là bội của $5$: $2020, 2015, \\dots, 5, 0$. Khi về $0$, chính An là người bốc viên cuối cùng và chiến thắng!',
          warn: 'Luôn kiểm tra $5 - x$ nằm đúng trong tập nước đi hợp lệ $\\{1, 2, 3, 4\\}$ với mọi $x \\in \\{1, 2, 3, 4\\}$!',
        },
      ],
      finalCheck:
        'Thử cỡ nhỏ $N = 6$: An bốc $1$ còn $5$; Bình bốc $x \\in \\{1..4\\}$ còn $5 - x$; An bốc nốt $5 - x$ viên thắng chắc!',
    },
    rubricTraps: [
      'Trong trò chơi đối xứng, quên chứng minh hai vị trí đối xứng nhau không chồng lên nhau (hoặc quên nước đầu chiếm tâm) (-0,5đ).',
      'Nêu người thắng đúng nhưng không chứng minh mọi nước đi của đối thủ đều có nước đáp trả hợp lệ.',
      'Chọn đơn biến giảm nhưng là số thực không có chặn bước nhảy tối thiểu.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Câu IV Vòng 1 và Câu cuối Vòng 2 KHTN rất chuộng các bài trò chơi hai người và chứng minh thuật toán dừng bằng Đơn biến!',
    },
    practiceHints: [
      {
        problem:
          'Hai người chơi đặt lần lượt các đồng xu tròn giống hệt nhau (bán kính $r$) lên một mặt bàn hình tròn bán kính $R > r$, không chồng lên nhau và không thò ra ngoài mép bàn. Ai không đặt được nữa là thua. Ai có chiến thuật chắc chắn thắng?',
        hint1: 'Thử trường hợp nhỏ $R = 1{,}5r$: người đầu tiên chỉ cần đặt đúng 1 đồng xu ngay tâm bàn là thắng luôn!',
        hint2: 'Với $R$ bất kỳ, người đầu đặt xu thứ nhất đồng tâm với mặt bàn, rồi mọi nước sau đặt đối xứng qua tâm $O$!',
        solution:
          '**Người đi trước** luôn có chiến thuật thắng:\n- Nước 1: Đặt đồng xu đầu tiên sao cho tâm đồng xu trùng khít với tâm $O$ của mặt bàn.\n- Các nước sau: Mỗi khi người thứ hai đặt một đồng xu có tâm tại điểm $P$, người đi trước đặt ngay một đồng xu có tâm tại $P\'$ đối xứng với $P$ qua tâm $O$.\nVì hình tròn mặt bàn và đồng xu trung tâm đều đối xứng qua $O$, nên nếu $P$ hợp lệ (cách tâm $O$ một khoảng $OP \\ge 2r$ và cách mép đủ $r$) thì $P\'$ cũng hợp lệ, không chồng lên xu ở tâm và không chồng lên xu tại $P$ (vì $PP\' = 2OP \\ge 4r > 2r$), cũng như không chồng lên bất kỳ xu cũ nào. Vậy người đi trước luôn có nước đi và chắc chắn thắng!',
        level: 'KHTN',
      },
    ],
  },

  'th-5': {
    topicId: 'th-5',
    targetTrack: 'khtn',
    intuition15s:
      'Lý thuyết Đồ thị mô hình hóa đối tượng thành **đỉnh** và quan hệ thành **cạnh nối**. Hai công cụ cốt lõi lớp 9 là **Bổ đề bắt tay** (tổng bậc các đỉnh bằng $2|E|$ nên số đỉnh bậc lẻ luôn chẵn) và **Định lý Ramsey $R(3, 3) = 6$** (trong $6$ người luôn có $3$ người đôi một quen hoặc đôi một lạ).',
    whyFormulaWorks:
      'Mỗi cạnh nối đúng $2$ đỉnh, nên khi cộng bậc $d(v)$ của tất cả các đỉnh lại, mỗi cạnh được đếm đúng $2$ lần: $\\sum d(v) = 2|E|$ (luôn chẵn!). Để chứng minh Ramsey $R(3, 3) = 6$: tô cạnh nối $2$ người quen màu Đỏ, $2$ người lạ màu Xanh. Xét $1$ đỉnh $A$ bất kỳ: $A$ có $5$ cạnh nối tới $5$ đỉnh còn lại nên theo Dirichlet có ít nhất $3$ cạnh cùng màu (giả sử $AB, AC, AD$ đều màu Đỏ). Khi đó nếu trong $3$ cạnh $BC, CD, DB$ có $1$ cạnh Đỏ (ví dụ $BC$) thì $\\triangle ABC$ toàn Đỏ; còn nếu không có cạnh Đỏ nào thì $\\triangle BCD$ toàn Xanh!',
    triggers: [
      'Đề cho $n$ người bắt tay nhau, hỏi có thể có $9$ người mà mỗi người bắt tay đúng $3$ người khác không → dùng ngay **Bổ đề bắt tay** ($9 \\cdot 3 = 27$ lẻ $\\Rightarrow$ VÔ LÝ ngay lập tức)!',
      'Đề cho $6$ người (hoặc $6$ điểm tô $2$ màu đoạn thẳng nối nhau) hỏi chứng minh tồn tại tam giác cùng màu → bật ngay **Ramsey $R(3, 3) = 6$**!',
      'Đề cho $17$ đỉnh tô $3$ màu cạnh nối nhau hỏi chứng minh tồn tại tam giác cùng màu → dùng mở rộng **Ramsey 3 màu**: từ $1$ đỉnh có $16$ cạnh vào $3$ màu $\\Rightarrow$ có $\\ge 6$ cạnh cùng màu (ví dụ Vàng), quy ngay về bài toán $R(3, 3) = 6$ cho $6$ đỉnh đầu mút kia!',
    ],
    preconditions: [
      'Khi mô hình hóa bài toán thành đồ thị, phải định nghĩa rõ: **Đỉnh** là gì, **Cạnh** (hoặc màu cạnh) biểu thị mối quan hệ nào, và kiểm tra tính đối xứng (quen nhau là hai chiều, khác với đồ thị có hướng thắng/thua trong giải đấu!).',
      'Khi chứng minh $R(3, 3) = 6$ trong phòng thi, luôn viết đủ $5$ dòng Dirichlet + xét tam giác $BCD$, không được trích tên định lý Ramsey mà bỏ qua chứng minh!',
    ],
    falseTriggers: [
      {
        cue: 'Áp dụng Bổ đề bắt tay cho đồ thị vô hướng khi bài toán có quan hệ một chiều (ví dụ "$A$ thắng $B$" không có nghĩa "$B$ thắng $A$")',
        whyTrap: 'Ở giải đấu thắng–thua, cần dùng tổng số trận thắng bằng tổng số trận thua $= \\binom{n}{2}$ chứ không nhân đôi bậc vô hướng.',
        doInstead: 'Phân biệt rõ quan hệ hai chiều (quen nhau, bắt tay $\\to$ đồ thị vô hướng) với một chiều (thắng–thua $\\to$ đồ thị có hướng).',
      },
    ],
    keyLemmas: [
      '\\text{Bổ đề bắt tay: } \\sum_{v \\in V} \\deg(v) = 2|E| \\Rightarrow \\text{Số đỉnh bậc lẻ luôn là số chẵn}',
      '\\text{Ramsey } R(3, 3) = 6: \\text{ Tô 2 màu mọi cạnh của } K_6 \\text{ luôn tạo ít nhất 1 tam giác cùng màu}',
      '\\text{Ramsey 3 màu } R(3, 3, 3) = 17: \\text{ Tô 3 màu mọi cạnh của } K_{17} \\text{ luôn có tam giác cùng màu}',
    ],
    workedExample: {
      title: 'Chứng minh Định lý Ramsey 2 màu (K₆) và mở rộng 3 màu (K₁₇)',
      problem:
        'Trong một phòng họp có $6$ đại biểu. Chứng minh rằng luôn tồn tại $3$ đại biểu đôi một quen nhau hoặc $3$ đại biểu đôi một không quen nhau.',
      steps: [
        {
          expr: '\\text{Biểu diễn 6 đại biểu là 6 điểm } A, B, C, D, E, F. \\text{ Nối 2 điểm màu ĐỎ nếu quen nhau, màu XANH nếu không quen nhau}',
          why: 'Mô hình hóa trực quan bài toán thành đồ thị đầy đủ $K_6$ tô $2$ màu cạnh.',
        },
        {
          expr: '\\text{Xét đỉnh } A: \\text{ có } 5 \\text{ đoạn thẳng xuất phát từ } A \\text{ được tô bởi } 2 \\text{ màu Đỏ/Xanh} \\Rightarrow \\text{theo Dirichlet, có ít nhất } \\lceil 5/2 \\rceil = 3 \\text{ đoạn cùng màu}',
          why: 'Áp dụng Dirichlet $5$ thỏ vào $2$ lồng để gom ra một chùm $3$ cạnh cùng màu.',
        },
        {
          expr: '\\text{Không mất tổng quát, giả sử } AB, AC, AD \\text{ đều có màu ĐỎ. Xét 3 cạnh nối giữa 3 đỉnh } B, C, D: \\; BC, CD, DB',
          why: 'Thu hẹp sự chú ý vào duy nhất tam giác $\\triangle BCD$.',
        },
        {
          expr: '\\text{TH1: Có ít nhất 1 cạnh (vd } BC\\text{) màu ĐỎ} \\Rightarrow \\triangle ABC \\text{ toàn ĐỎ (3 người đôi một quen nhau). TH2: Không có cạnh nào màu ĐỎ} \\Rightarrow \\triangle BCD \\text{ toàn XANH (3 người đôi một lạ nhau)}',
          why: 'Xét trọn vẹn $2$ khả năng phủ kín $100\\%$ mọi tình huống, hoàn tất chứng minh Ramsey!',
        },
      ],
      finalCheck:
        'Chú ý với $5$ người thì KHÔNG ĐÚNG (vẽ ngũ giác đều $5$ cạnh Đỏ và $5$ đường chéo ngôi sao màu Xanh — không có tam giác cùng màu nào!). Vậy $6$ là số nhỏ nhất tối ưu!',
    },
    rubricTraps: [
      'Dùng từ "theo định lý Ramsey $R(3, 3) = 6$" mà không tự chứng minh lại trong bài thi (-0,5đ).',
      'Trong bài $K_{17}$ tô $3$ màu, chia sai Dirichlet $16$ cạnh vào $3$ màu (ra ít nhất $\\lceil 16/3 \\rceil = 6$ cạnh cùng màu, vừa khít $K_6$!).',
      'Quên giả sử không mất tổng quát cho màu Đỏ/Xanh.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Mô hình hóa đồ thị + Bổ đề bắt tay + Ramsey là bộ ba rất hay xuất hiện ở Câu IV Vòng 2 KHTN và đề thi HSG Hà Nội.',
    },
    practiceHints: [
      {
        problem:
          'Có thể tổ chức một buổi giao lưu gồm $15$ học sinh sao cho mỗi học sinh bắt tay với đúng $7$ học sinh khác hay không?',
        hint1: 'Tính tổng số bậc của tất cả $15$ đỉnh: $15 \\times 7$.',
        hint2: 'So sánh với Bổ đề bắt tay: tổng bậc phải là số chẵn ($= 2|E|$)!',
        solution:
          'Mô hình hóa mỗi học sinh là $1$ đỉnh và mỗi cái bắt tay là $1$ cạnh nối hai đỉnh. Khi đó bậc mỗi đỉnh đều bằng $7$. Tổng bậc của cả $15$ đỉnh là $15 \\cdot 7 = 105$, là một số LẺ. Tuy nhiên theo bổ đề bắt tay, tổng bậc các đỉnh luôn bằng $2$ lần số cạnh nên phải là số CHẴN (mâu thuẫn!). Vậy KHÔNG THỂ tổ chức được.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'combinatorics',
      presetId: 'dirichlet-co-ban',
      label: 'Luyện Dirichlet nền tảng cho Ramsey trong Lab Tổ hợp',
    },
  },

  'th-6': {
    topicId: 'th-6',
    targetTrack: 'khtn',
    intuition15s:
      'Bài toán **Cực trị Tổ hợp** (chọn tối đa bao nhiêu số không xung đột) luôn đòi hỏi đúng $2$ phần độc lập. Phần 1 **chỉ ra một cách chọn đạt mốc $K$**, và Phần 2 **chứng minh không thể chọn $K + 1$ phần tử** bằng cách chia tập gốc thành các nhóm xung đột (lớp số dư / cặp đối xứng).',
    whyFormulaWorks:
      'Phân hoạch tập $S = \\{1, \\dots, N\\}$ theo lớp đồng dư modulo $m$ ($R_0, R_1, \\dots, R_{m-1}$) sẽ gom toàn bộ các ràng buộc tổng chia hết cho $m$ thành các cặp lớp đối nhau $(R_r, R_{m-r})$! Trong mỗi cặp đối nhau, bạn KHÔNG THỂ lấy đồng thời phần tử từ cả hai lớp, nên tối ưu nhất là hốt trọn lớp nào có kích thước lớn hơn, cộng thêm tối đa $1$ phần tử ở lớp tự đối $R_0$ và $R_{m/2}$ (nếu $m$ chẵn)!',
    triggers: [
      'Đề hỏi "Chọn tối đa bao nhiêu số từ $1..N$ sao cho tổng hai số bất kỳ không chia hết cho $m$" → phân hoạch ngay $1..N$ thành $m$ lớp số dư mod $m$, ghép cặp $(R_1, R_{m-1}), (R_2, R_{m-2}), \\dots$!',
      'Đề hỏi "Chọn tối đa bao nhiêu số từ $1..N$ sao cho hiệu hai số bất kỳ khác $d$" → phân hoạch $1..N$ thành $d$ dãy cấp số cộng công sai $d$: $\\{1, 1+d, 1+2d, \\dots\\}$ rồi lấy cách ô (cứ $2$ số liên tiếp trên dãy chỉ lấy được tối đa $1$ số)!',
    ],
    preconditions: [
      'Không bao giờ được chỉ tìm ra đáp số $K$ mà thiếu một trong hai phần: (1) Chỉ ra tập con thực sự có đúng $K$ phần tử thỏa đề; (2) Chứng minh chặt mọi tập có $K + 1$ phần tử đều vi phạm!',
      'Khi chia lớp đồng dư mod $m$, đếm thật cẩn thận số phần tử của TỪNG lớp $R_r$ (khi $N$ không chia hết cho $m$, các lớp đầu $R_1, \\dots, R_{N \\bmod m}$ có nhiều hơn các lớp sau $1$ phần tử!).',
    ],
    falseTriggers: [
      {
        cue: 'Trong bài tổng hai số không chia hết cho $7$, thấy $R_0$ có $14$ phần tử rồi bỏ trống hoàn toàn lớp $R_0$ thay vì lấy $1$ phần tử của $R_0$',
        whyTrap: 'Lấy ĐÚNG $1$ phần tử trong $R_0$ không bao giờ tạo cặp có tổng chia hết cho $7$ với bất kỳ số nào khác (kể cả trong $R_1..R_6$)! Bỏ $R_0$ làm thiếu mất $1$ phần tử so với giá trị lớn nhất!',
        doInstead: 'Nhớ công thức chuẩn: lớp $R_0$ luôn lấy được tối đa **$1$** số; nếu $m$ chẵn thì lớp giữa $R_{m/2}$ cũng lấy được tối đa **$1$** số!',
      },
    ],
    keyLemmas: [
      '\\text{Cực trị tổ hợp luôn gồm 2 vế: Chỉ ra cấu hình đạt } K \\; + \\; \\text{Chứng minh } K + 1 \\text{ vi phạm}',
      '\\text{Phân hoạch mod } m \\text{ (tránh } a + b \\equiv 0 \\pmod m\\text{): } K_{\\max} = 1 + \\sum_{r=1}^{\\lfloor (m-1)/2 \\rfloor} \\max(|R_r|, |R_{m-r}|) + [m \\text{ chẵn}]',
    ],
    workedExample: {
      title: 'Cực trị tổ hợp phân hoạch lớp đồng dư mod 7 (Câu 5 Vòng 2 KHTN)',
      problem:
        'Từ tập $S = \\{1, 2, 3, \\dots, 50\\}$, có thể chọn tối đa bao nhiêu số sao cho không có hai số phân biệt nào có tổng chia hết cho $7$?',
      steps: [
        {
          expr: '\\text{Chia } S \\text{ thành 7 lớp số dư khi chia cho 7 (vì } 50 = 7 \\cdot 7 + 1\\text{): } |R_1| = 8; \\quad |R_0| = |R_2| = |R_3| = |R_4| = |R_5| = |R_6| = 7',
          why: 'Đếm chính xác cỡ từng lớp số dư: duy nhất lớp $R_1 = \\{1, 8, 15, 22, 29, 36, 43, 50\\}$ có $8$ phần tử, $6$ lớp còn lại mỗi lớp có đúng $7$ phần tử.',
        },
        {
          expr: '\\text{Phần 1 (Chứng minh } K \\le 23\\text{): Xét 3 cặp lớp xung đột } (R_1, R_6),\\; (R_2, R_5),\\; (R_3, R_4) \\text{ và lớp tự xung đột } R_0',
          why: 'Trong mỗi cặp $(R_r, R_{7-r})$, không thể chọn phần tử ở cả hai lớp cùng lúc nên chỉ chọn được tối đa $\\max(|R_r|, |R_{7-r}|)$ số; riêng $R_0$ chọn tối đa $1$ số.',
        },
        {
          expr: 'K \\le 1 + \\max(8, 7) + \\max(7, 7) + \\max(7, 7) = 1 + 8 + 7 + 7 = 23',
          why: 'Cộng chặn trên của cả $4$ nhóm phân hoạch rời nhau thu ngay $K \\le 23$.',
        },
        {
          expr: '\\text{Phần 2 (Chỉ ra cách chọn đạt đúng 23 số): Chọn } A = \\{7\\} \\cup R_1 \\cup R_2 \\cup R_3 \\; (|A| = 1 + 8 + 7 + 7 = 23)',
          why: 'Kiểm tra tổng hai số bất kỳ trong $A$: số dư chỉ nằm trong tập $\\{0+1, 0+2, 0+3, 1+1, 1+2, 1+3, 2+2, 2+3, 3+3\\} = \\{1, 2, 3, 4, 5, 6\\}$, hoàn toàn KHÔNG có số nào chia hết cho $7$! Vậy tối đa là $23$ số.',
          warn: 'Thiếu Phần 2 (không chỉ ra tập $A$ cụ thể) sẽ bị trừ đúng một nửa số điểm câu này!',
        },
      ],
      finalCheck:
        'Kiểm tra tổng số phần tử toàn tập $S$: $8 + 6 \\cdot 7 = 50$ (khớp). Tập $A$ gồm $23$ số rõ ràng, hoàn toàn hợp lệ.',
    },
    rubricTraps: [
      'Bỏ quên phần tử duy nhất trong lớp $R_0$ (hoặc lớp $R_{m/2}$ khi $m$ chẵn) làm đáp án bị hụt đi $1$ hoặc $2$ (-0,5đ).',
      'Đếm sai kích thước lớp dư $R_1$ khi $N$ không chia hết cho $m$.',
      'Chứng minh được $K \\le 23$ nhưng quên chỉ ra ví dụ tập $A$ đạt $23$ phần tử.',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Dạng chuẩn mực của Câu 5 (Câu cuối phân loại $9{,}5 - 10$đ) Vòng 2 KHTN: chỉ cần nắm chắc kỹ thuật phân hoạch lớp đồng dư + trình bày đủ 2 vế là hoàn toàn có thể chinh phục trọn điểm!',
    },
    practiceHints: [
      {
        problem:
          'Từ tập $\\{1, 2, \\dots, 20\\}$, chọn tối đa bao nhiêu số sao cho không có hai số nào có tổng chia hết cho $4$?',
        hint1: 'Chia thành $4$ lớp mod $4$: $|R_0| = |R_1| = |R_2| = |R_3| = 5$.',
        hint2: 'Cặp xung đột $(R_1, R_3)$ chọn tối đa $5$ số; lớp $R_0$ chọn tối đa $1$ số; lớp $R_2$ (vì $2 + 2 \\equiv 0 \\pmod 4$) cũng chọn tối đa $1$ số!',
        solution:
          'Phân hoạch $\\{1..20\\}$ thành $4$ lớp mod $4$, mỗi lớp có $5$ số: $R_0, R_1, R_2, R_3$. Trong $R_0$ chọn được tối đa $1$ số; trong $R_2$ chọn được tối đa $1$ số (vì hai số cùng $R_2$ cộng lại chia hết cho $4$); trong cặp $(R_1, R_3)$ chỉ được lấy phần tử thuộc $1$ trong $2$ lớp nên tối đa $5$ số. Do đó chọn tối đa $1 + 1 + 5 = 7$ số. Ví dụ đạt $7$ số: $\\{4, 2\\} \\cup \\{1, 5, 9, 13, 17\\}$ (mọi cặp đều có tổng không chia hết cho $4$).',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'combinatorics',
      presetId: 'dirichlet-chia-het',
      label: 'Thử nghiệm lớp số dư trong Lab Tổ hợp',
    },
  },

  'th-8': {
    topicId: 'th-8',
    targetTrack: 'khtn',
    intuition15s:
      'Hình học Tổ hợp là nơi hình học gặp tư duy đếm và bất biến: **Bao lồi** giống như căng một sợi dây chun bọc kín quanh tất cả các chiếc đinh đóng trên bảng (mọi điểm còn lại đều nằm gọn bên trong đa giác lồi đó); **Điểm lưới nguyên $(x; y) \\in \\mathbb{Z}^2$** có công thức **Định lý Pick** siêu đẹp tính diện tích đa giác lưới $S = I + \\frac{B}{2} - 1$ và bổ đề trung điểm lưới cực nhanh bằng Dirichlet $5$ điểm vào $4$ lớp chẵn–lẻ $(C,C), (C,L), (L,C), (L,L)$!',
    whyFormulaWorks:
      'Bổ đề $5$ điểm lưới nguyên: mỗi điểm nguyên $(x; y)$ có cặp tính chẵn lẻ $(x \\bmod 2, y \\bmod 2)$ chỉ rơi vào $4$ khả năng $\\{(0,0), (0,1), (1,0), (1,1)\\}$. Với $5$ điểm lưới bất kỳ, theo Dirichlet có ít nhất $2$ điểm $A(x_1, y_1), B(x_2, y_2)$ cùng cặp chẵn lẻ, nên $x_1 + x_2$ và $y_1 + y_2$ đều chẵn $\\Rightarrow$ trung điểm $M\\left(\\frac{x_1+x_2}{2}; \\frac{y_1+y_2}{2}\\right)$ CŨNG LÀ ĐIỂM LƯỚI NGUYÊN! Với **Phủ hình**, muốn chứng minh $k$ hình tròn nhỏ không phủ nổi hình lớn, hãy so sánh **Tổng diện tích** (hoặc **Tổng chu vi / Tổng đường kính chiếu lên 1 trục**)!',
    triggers: [
      'Đề cho $5$ điểm có tọa độ nguyên trên mặt phẳng tọa độ, hỏi chứng minh tồn tại $2$ điểm có trung điểm là điểm nguyên → bật ngay **Dirichlet $4$ lớp chẵn–lẻ tọa độ**!',
      'Đề cho $n$ điểm trên mặt phẳng (không có $3$ điểm thẳng hàng), hỏi tồn tại bao lồi hoặc tam giác không chứa điểm nào bên trong → dựng **Bao lồi** (đa giác lồi nhỏ nhất chứa tất cả $n$ điểm) rồi tam giác hóa!',
      'Đề hỏi chứng minh không thể phủ hình lớn $H$ bằng các hình nhỏ $H_1, \\dots, H_k$ (hoặc cắt ghép hình này thành hình kia) → kiểm tra ngay **Bất biến diện tích**, **Tô màu ô lưới**, hoặc **Đếm số điểm mốc cách nhau $> d$**!',
    ],
    preconditions: [
      'Khi dùng **Phủ hình bằng điểm mốc** (ví dụ $7$ hình tròn bán kính $1$ không phủ được hình tròn bán kính $3$), chỉ cần chỉ ra $8$ điểm nằm trong hình lớn sao cho khoảng cách giữa $2$ điểm bất kỳ đều lớn hơn đường kính $2$ của hình tròn nhỏ — lúc đó $7$ hình nhỏ không thể chứa hết $8$ điểm (Dirichlet)!',
      'Khi dùng Định lý Pick $S = I + \\frac{B}{2} - 1$, nhớ chỉ áp dụng cho đa giác đơn có TẤT CẢ các đỉnh là điểm lưới nguyên.',
    ],
    falseTriggers: [
      {
        cue: 'Thấy tổng diện tích của $k$ hình nhỏ LỚN HƠN diện tích hình lớn rồi kết luận ngay "phủ được"',
        whyTrap: 'Tổng diện tích lớn hơn chỉ là điều kiện CẦN (chưa đủ vì hình tròn không thể xếp khít mà không thừa khe hoặc chồng lấn)!',
        doInstead: 'Muốn chứng minh "không phủ được" khi diện tích vẫn đủ, hãy chuyển sang **chiến thuật điểm mốc (Dirichlet)** hoặc **chiếu đường kính lên một đường thẳng**!',
      },
    ],
    keyLemmas: [
      '\\text{5 điểm lưới nguyên} \\Rightarrow \\exists\\text{ 2 điểm có trung điểm là điểm lưới nguyên (Dirichlet 4 lớp chẵn–lẻ)}',
      '\\text{Định lý Pick: } S = I + \\frac{B}{2} - 1 \\quad (I: \\text{ điểm lưới trong},\\; B: \\text{ điểm lưới trên biên})',
      '\\text{Không tồn tại tam giác đều có cả 3 đỉnh là điểm lưới nguyên (chứng minh bằng } S = \\frac{a^2\\sqrt{3}}{4} \\text{ vô tỉ } \\ne \\text{ hữu tỉ!)}',
    ],
    workedExample: {
      title: 'Chứng minh không tồn tại tam giác đều có 3 đỉnh là điểm lưới nguyên (KHTN)',
      problem:
        'Trên mặt phẳng tọa độ $Oxy$, chứng minh rằng không tồn tại tam giác đều $ABC$ nào mà cả ba đỉnh $A, B, C$ đều có tọa độ là các số nguyên.',
      steps: [
        {
          expr: '\\text{Giả sử tồn tại tam giác đều } ABC \\text{ có } A(x_1; y_1),\\; B(x_2; y_2),\\; C(x_3; y_3) \\in \\mathbb{Z}^2 \\text{ cạnh } a > 0',
          why: 'Bắt đầu chứng minh bằng phản chứng để đối chiếu tính hữu tỉ – vô tỉ của diện tích $S_{\\triangle ABC}$.',
        },
        {
          expr: 'a^2 = AB^2 = (x_2 - x_1)^2 + (y_2 - y_1)^2 \\in \\mathbb{N}^* \\Rightarrow S_{\\triangle ABC} = \\frac{a^2\\sqrt{3}}{4} \\text{ là SỐ VÔ TỈ}',
          why: 'Vì $a^2$ là số nguyên dương khác $0$ và $\\sqrt{3}$ vô tỉ nên $\\frac{a^2\\sqrt{3}}{4}$ chắc chắn là số vô tỉ.',
        },
        {
          expr: '\\text{Bao kín } \\triangle ABC \\text{ trong hình chữ nhật nhỏ nhất có các cạnh song song } Ox, Oy \\text{ đi qua các đỉnh } A, B, C',
          why: 'Tính lại $S_{\\triangle ABC}$ bằng phương pháp hình học lớp 7–8 (KHÔNG cần công thức tọa độ cấp 3!): lấy diện tích hình chữ nhật nguyên trừ đi diện tích tối đa $3$ tam giác vuông có hai cạnh góc vuông là số nguyên!',
          warn: 'Cách bọc hình chữ nhật này hoàn toàn $100\\%$ THCS, ai đọc cũng phục và không cần định thức hay vectơ!',
        },
        {
          expr: 'S_{\\text{HCN}} \\in \\mathbb{N},\\; S_{\\text{các tam giác vuông biên}} = \\frac{u \\cdot v}{2} \\in \\mathbb{Q} \\Rightarrow S_{\\triangle ABC} \\in \\mathbb{Q} \\; (\\text{mâu thuẫn với } S_{\\triangle ABC} \\text{ vô tỉ!})',
          why: 'Diện tích tính bằng cách 1 là số vô tỉ, tính bằng cách 2 là số hữu tỉ (nửa số nguyên) $\\Rightarrow$ mâu thuẫn tuyệt đối! Vậy không tồn tại tam giác đều nguyên.',
        },
      ],
      finalCheck:
        'Kiểm chứng mở rộng: bằng đúng lập luận trên còn chứng minh được ngay lục giác đều cũng không thể đặt cả $6$ đỉnh vào lưới nguyên!',
    },
    rubricTraps: [
      'Dùng công thức diện tích tam giác bằng định thức / tích có hướng vectơ (vượt chương trình THCS) thay vì bọc hình chữ nhật trừ tam giác vuông.',
      'Quên khẳng định $a^2 > 0$ trước khi kết luận $\\frac{a^2\\sqrt{3}}{4}$ là số vô tỉ.',
      'Trong bài $5$ điểm lưới nguyên, nhầm sang chỉ xét tính chẵn lẻ của $x + y$ (chỉ có $2$ lớp, không suy ra được cả $x_1+x_2$ lẫn $y_1+y_2$ cùng chẵn!).',
    ],
    examScaling: {
      soHaNoi:
        'Không thi trong đề công lập Sở HN.',
      chuyenKhtn:
        'Là sắc màu độc đáo ở Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN: cực kỳ sắc bén nếu biết bọc hình chữ nhật, lập lưới chẵn–lẻ và đặt điểm mốc Dirichlet.',
    },
    practiceHints: [
      {
        problem:
          'Cho $5$ điểm có tọa độ nguyên bất kỳ trên mặt phẳng $Oxy$. Chứng minh luôn tồn tại ít nhất $2$ điểm trong đó có trung điểm cũng là điểm có tọa độ nguyên.',
        hint1: 'Xét tính chẵn lẻ của cả hoành độ và tung độ $(x \\bmod 2, y \\bmod 2)$.',
        hint2: 'Có $4$ khả năng: (Chẵn, Chẵn), (Chẵn, Lẻ), (Lẻ, Chẵn), (Lẻ, Lẻ) — dùng Dirichlet cho $5$ điểm!',
        solution:
          'Mỗi điểm nguyên $(x; y)$ được phân vào $1$ trong $4$ loại theo tính chẵn lẻ của $(x, y)$: (C, C), (C, L), (L, C), (L, L). Có $5$ điểm xếp vào $4$ loại nên theo nguyên lý Dirichlet có ít nhất $2$ điểm $A(x_1; y_1)$ và $B(x_2; y_2)$ thuộc cùng một loại. Khi đó $x_1$ cùng tính chẵn lẻ với $x_2$ (nên $x_1 + x_2$ chẵn) và $y_1$ cùng tính chẵn lẻ với $y_2$ (nên $y_1 + y_2$ chẵn). Vậy trung điểm $M\\left(\\frac{x_1+x_2}{2}; \\frac{y_1+y_2}{2}\\right)$ có cả hoành độ và tung độ đều là số nguyên.',
        level: 'KHTN',
      },
    ],
    linkedLab: {
      labId: 'combinatorics',
      presetId: 'lat-domino-5x5',
      label: 'Tương tác lưới ô vuông & chẵn lẻ trong Lab Tổ hợp',
    },
  },

  'tl-1': {
    topicId: 'tl-1',
    targetTrack: 'both',
    intuition15s:
      'Trong phòng thi Toán $120$ phút Sở HN, khoảng cách giữa $8{,}25$ và $9{,}25$ hầu như KHÔNG nằm ở việc bạn giải được câu khó nhất, mà nằm ở việc **KHÓA CHẶT $8{,}5$ ĐIỂM NỀN TẢNG không rụng một vết $0{,}25$đ oan nào**! Hãy chia $120$ phút thành **3 trạm thời gian kỷ luật**: $65$ phút đầu khóa chắc $8{,}5$đ (Câu I, II, III, IV.1, IV.2a–b) $\\rightarrow$ $35$ phút chinh phục phân loại (II.3, III.3, IV.2c, V) $\\rightarrow$ $20$ phút vàng kiểm tra chéo bằng Casio và Checklist $12$ lỗi oan!',
    whyFormulaWorks:
      'Tâm lý phòng thi khiến học sinh rất dễ mắc bẫy "sa lầy": đâm đầu $30$ phút vào ý 3 Hình học ($0{,}5$đ) trong khi bài Rút gọn hoặc Câu III.1 bị sai dấu mất trắng $1{,}0$đ! Chiến thuật "Trạm khóa điểm $8{,}5$" bảo vệ trọn vẹn phần điểm chắc ăn trước, giúp tâm lý cực kỳ vững vàng khi bước vào câu phân loại $9+$.',
    triggers: [
      'Phút 0–3 → đọc lướt TOÀN BỘ đề, gạch chân các từ khóa bẫy: *"x nguyên"* hay *"tìm x"*, *"đường kính"* hay *"bán kính"*, *"không nắp"*, *"làm tròn đến..."*, *"phân biệt"*.',
      'Phút 3–65 → giải dứt điểm toàn bộ phần điểm chắc ($8{,}0 - 8{,}5$đ), vừa làm xong mỗi câu kiểm tra tức thì bằng Casio ($30$ giây/câu)!',
      'Phút 65–105 → đánh tập trung vào 3 câu phân loại: Câu II.3 ($0{,}5$đ), Câu IV.2c ($0{,}5 - 0{,}75$đ), Câu V ($0{,}5$đ). Quá $12$ phút một ý mà chưa ra hướng thì tạm chuyển ý khác ngay!',
      'Phút 105–120 → rà soát **Checklist 12 lỗi oan** (ĐKXĐ, đơn vị, kết luận, dấu "=" BĐT, thử nghiệm ngược vào đề gốc!).',
    ],
    preconditions: [
      'Mang đủ $2$ bút bi cùng màu mực (tránh hết mực), compa chắc chân, thước kẻ trong suốt chia vạch rõ, máy tính Casio được phép mang vào phòng thi đã kiểm tra pin và cài sẵn chế độ **D (Degree)**!',
      'Không viết bài làm trên giấy nháp quá chi tiết làm mất thời gian chép lại — chỉ nháp công thức cốt lõi và bước rút gọn.',
    ],
    falseTriggers: [
      {
        cue: 'Cố giải Câu V ($0{,}5$đ) hoặc Câu IV.2c ($0{,}5$đ) ngay khi vừa đọc đề hoặc sa lầy $40$ phút bỏ quên kiểm tra lại Câu I–III',
        whyTrap: 'Một lỗi sai dấu ở Câu II.2 hay quên chia đôi đường kính ở Câu IV.1 làm mất tới $0{,}75 - 1{,}0$đ, lớn hơn cả điểm câu khó!',
        doInstead: 'Tuyệt đối tuân thủ nguyên tắc: **Khóa $8{,}5$đ sạch bóng $0$ lỗi trước khi săn $0{,}5$đ câu khó!**',
      },
    ],
    keyLemmas: [
      'Trạm 1 (0–65p): Khóa 8{,}5đ (I + II.1–2 + III.1–2 + IV.1 + IV.2a–b)',
      'Trạm 2 (65–105p): Săn 1{,}5đ phân loại (II.3 + III.3 + IV.2c + V)',
      'Trạm 3 (105–120p): Soát 12 lỗi oan (ĐKXĐ, Đổi đơn vị, Dấu "=", Kết luận, Thử Casio)',
    ],
    workedExample: {
      title: 'Quy trình rà soát 10 phút cuối cứu ngay 0,75 – 1,25 điểm oan',
      problem:
        'Còn $12$ phút cuối giờ thi Toán Sở HN, bạn đã làm xong tới $9{,}5$đ đề. Thực hiện $4$ bước quét lỗi nhanh theo đúng thứ tự ưu tiên điểm cao nhất.',
      steps: [
        {
          expr: 'Quét 1 (Câu II Rút gọn — 2 phút): Nhập nguyên biểu thức gốc - biểu thức rút gọn vào Casio, bấm CALC x = 2{,}37 → phải bằng đúng 0',
          why: 'Bắt sống $100\\%$ lỗi sai dấu khi rút gọn phân thức; đồng thời soi lại câu kết luận có ghi đủ "thỏa mãn ĐKXĐ" không.',
        },
        {
          expr: 'Quét 2 (Câu III Lập PT & Vi-ét — 3 phút): Thay nghiệm vào LỜI VĂN đề bài (không chỉ thay vào PT mình tự lập!) và soi lại dòng $\\Delta > 0$',
          why: 'Phát hiện lỗi đổi sai phút sang giờ, nhầm kế hoạch/thực tế hoặc quên điều kiện $\\Delta \\ge 0$ của Vi-ét.',
        },
        {
          expr: 'Quét 3 (Câu I & Câu IV.1 Thực tế — 3 phút): Cộng tổng tần số tương đối = 100%, soi lại đường kính / bán kính, $\\pi ≈ 3{,}14$, và chế độ D trên Casio',
          why: 'Đây là $2$ câu hay mất điểm oan nhất do đọc vội đường kính thành bán kính hoặc sai làm tròn.',
        },
        {
          expr: 'Quét 4 (Câu IV.2 Hình & Câu V — 2 phút): Kiểm tra tên đỉnh tam giác đồng dạng khớp góc, kiểm tra dấu "=" Câu V và đọc lại đủ 5 câu kết luận "Vậy..."',
          why: 'Khóa trọn các mốc $0{,}25$đ trình bày cuối cùng trên toàn bài thi.',
        },
      ],
      finalCheck:
        'Thực hành đúng quy trình 120 phút này trên ít nhất $3$ đề thi thử trong mục **Luyện đề** để biến nó thành phản xạ tự nhiên trước ngày thi thật!',
    },
    rubricTraps: [
      'Bỏ sót câu kết luận "Vậy..." ở cuối mỗi ý lớn (-0,25đ).',
      'Ghi sai thứ tự câu hoặc làm nhầm giấy thi thiếu số báo danh/mã tờ.',
      'Sa lầy vào $1$ ý khó quá $15$ phút làm bỏ trống câu dễ hơn phía sau.',
    ],
    examScaling: {
      soHaNoi:
        'Chiến thuật $120$ phút giúp học sinh ổn định phong độ $9{,}0 - 9{,}5$đ mà không bao giờ bị "tụt điểm oan" trong phòng thi.',
      chuyenKhtn:
        'Với đề KHTN $150$ phút: dành $10$ phút đầu quét cấu trúc, ưu tiên dứt điểm Câu 1 ($2{,}5 - 3{,}0$đ) + Câu 2a + Câu 3a–b trong $85$ phút đầu để khóa điểm sàn đỗ Chuyên rồi mới dốc sức cho Câu 3c & Câu 4–5!',
    },
    practiceHints: [
      {
        problem:
          'Trong phòng thi Toán $120$ phút, nếu đến phút $80$ bạn vẫn chưa nghĩ ra Câu IV.2c ($0{,}5$đ) nhưng chưa hề đọc Câu V ($0{,}5$đ), bạn nên làm gì ngay lập tức?',
        hint1: 'Câu V Sở HN gần đây là bài tối ưu thực tế bậc hai/AM-GM, thường tốn ít thời gian nghĩ hơn ý 3 Hình học!',
        hint2: 'Tạm bỏ giấy trống $10$ dòng cho Câu IV.2c rồi nhảy sang giải ngay Câu V trong $10-12$ phút, sau đó mới quay lại hình nếu còn giờ.',
        solution:
          'Ngay lập tức chừa trống khoảng $10-12$ dòng cho Câu IV.2c, chuyển sang đọc và giải Câu V (tối ưu thực tế Sở HN thường chỉ cần đặt ẩn và ép hằng đẳng thức trong $8-10$ phút). Sau khi chốt chắc $0{,}5$đ Câu V và dành $12$ phút rà soát toàn bài bằng Casio, thời gian dư còn lại mới quay lại chinh phục Câu IV.2c!',
        level: 'Sở HN',
      },
    ],
  },

  'tl-2': {
    topicId: 'tl-2',
    targetTrack: 'both',
    intuition15s:
      'Máy tính Casio fx-580VN X / fx-880BTG không chỉ để cộng trừ nhân chia — nó là **máy soi đáp án thần tốc** trong phòng thi! Bạn có thể kiểm tra biểu thức rút gọn sai hay đúng chỉ trong $10$ giây bằng phím `CALC`, tách phương trình bậc $3$ / bậc $4$ bằng `Menu 9` (Equation), và dò chính xác **điểm rơi BĐT Câu V** hay kẹp $P$ nguyên bằng chức năng `TABLE` (`Menu 8`)!',
    whyFormulaWorks:
      'Hai biểu thức đại số $A(x)$ và $B(x)$ bằng nhau với mọi $x$ thuộc ĐKXĐ thì hiệu $A(x) - B(x)$ phải bằng ĐÚNG $0$ khi thay một số lẻ bất kỳ như $x = 2{,}37$ (tránh số đẹp $0, 1, 4$ dễ trùng ngẫu nhiên!). Tương tự, quét `TABLE` hàm $f(x)$ trên đoạn $[a; b]$ với bước nhảy nhỏ lập tức hiển thị trực quan giá trị nhỏ nhất, giá trị lớn nhất và tọa độ điểm rơi $x_0$ trước khi bạn viết lời giải tự luận!',
    triggers: [
      'Vừa rút gọn xong Câu II.2 → nhập `(Biểu thức gốc) - (Biểu thức rút gọn)` rồi bấm `CALC x = 2.37`: ra `0` là đúng $100\\%$, khác `0` là sai dấu ngay!',
      'Giải Câu II.3 tìm $x$ thực để $P$ nguyên hay tìm Min/Max → bật `TABLE` (`Menu 8`) quét $x$ từ $0$ đến $20$ (step $0{,}5$ hoặc $1$) để nhìn thẳng cận dưới, cận trên và điểm rơi của $P$!',
      'Gặp phương trình bậc $3$ / bậc $4$ trong bài tương giao hay hệ PT KHTN → bấm `Menu 9 → 2` (Polynomial) tìm nghiệm đẹp $x_0$ để chia đa thức rút nhân tử $(x - x_0)$ cực nhanh!',
      'Giải bài phương trình vô tỉ (Câu 1 KHTN) → dùng `SHIFT CALC` (`SOLVE`) với các giá trị mồi $x = 0, 1, 2, -1$ để phát hiện ngay nghiệm đẹp cho kỹ thuật nhân liên hợp!',
    ],
    preconditions: [
      'LUÔN kiểm tra góc màn hình Casio hiện chữ **D** (độ) chứ không phải **R** (radian) hay **G** trước khi bấm $\\sin, \\cos, \\tan$ ở Câu IV.1!',
      'Casio chỉ dùng để **dò hướng, soi điểm rơi và kiểm chứng đáp án** — trong bài tự luận vẫn bắt buộc trình bày đầy đủ mọi bước biến đổi đại số chuẩn THCS.',
    ],
    falseTriggers: [
      {
        cue: 'Bấm `CALC` thử biểu thức rút gọn tại đúng $x = 0$ hoặc $x = 1$ rồi thấy bằng $0$ nên tin chắc mình đúng',
        whyTrap: 'Hai biểu thức khác hẳn nhau vẫn có thể tình cờ trùng giá trị tại $x = 0$ (ví dụ $\\frac{x}{x+1}$ và $\\frac{x^2}{x+1}$ đều bằng $0$ tại $x = 0$)!',
        doInstead: 'Luôn thử bằng một số thập phân vô thưởng vô phạt nằm trong ĐKXĐ như **`x = 2.37`** hoặc **`x = 5.19`**!',
      },
      {
        cue: 'Bấm `SOLVE` (`SHIFT CALC`) tìm ra $1$ nghiệm rồi dừng lại tưởng phương trình chỉ có đúng $1$ nghiệm',
        whyTrap: 'Lệnh `SOLVE` của Casio chỉ trả về ĐÚNG $1$ nghiệm gần giá trị khởi tạo nhất!',
        doInstead: 'Nếu muốn dò đủ các nghiệm, hãy chia phương trình cho $(x - x_1)$ rồi `SOLVE` tiếp hoặc quét `TABLE` để nhìn số lần đổi dấu!',
      },
    ],
    keyLemmas: [
      'Soi rút gọn 10s: Nhập P_{gốc}(X) - P_{rút gọn}(X) \\xrightarrow{CALC X = 2{,}37} 0',
      'Soi điểm rơi & miền giá trị: Menu 8 (TABLE) quét f(X) trên [a; b] với Step nhỏ',
      'Tìm nhân tử nghiệm đẹp: Menu 9 (Equation) hoặc SHIFT CALC (SOLVE) với nhiều mồi X_0',
    ],
    workedExample: {
      title: 'Quy trình 4 chạm Casio kiểm tra rút gọn & soi điểm rơi Câu V',
      problem:
        'Giả sử bạn rút gọn $P = \\frac{\\sqrt{x}}{\\sqrt{x}-2} - \\frac{2\\sqrt{x}}{x-4}$ ra kết quả $P_{\\text{nháp}} = \\frac{x}{x-4}$, và ở Câu V cần tìm GTNN của $Q(x) = x + \\frac{4}{x}$ với $x \\ge 3$. Thực hành $4$ bước kiểm chứng bằng Casio fx-580VN X.',
      steps: [
        {
          expr: '\\text{Bước 1 (Kiểm tra rút gọn): Nhập } \\frac{\\sqrt{X}}{\\sqrt{X}-2} - \\frac{2\\sqrt{X}}{X-4} - \\frac{X}{X-4}',
          why: 'Viết hiệu giữa biểu thức gốc của đề và kết quả rút gọn của mình trên cùng $1$ dòng máy tính.',
        },
        {
          expr: 'Bước 2 (Bấm CALC X = 2{,}37): Kết quả = 0 → ĐÚNG TUYỆT ĐỐI!',
          why: 'Kiểm chứng đại số chính xác đến $10$ chữ số thập phân trong chưa đầy $10$ giây (nếu ra khác $0$, quay lại soi ngay bước quy đồng tử số!).',
        },
        {
          expr: '\\text{Bước 3 (Soi điểm rơi Câu V): Vào Menu 8 (TABLE), nhập } f(X) = X + \\frac{4}{X},\\; \\text{Start } = 3,\\; \\text{End } = 8,\\; \\text{Step } = 0{,}5',
          why: 'Quét bảng giá trị trên đúng miền $x \\ge 3$ để nhìn xem cực tiểu rơi vào biên $x = 3$ hay ở giữa.',
        },
        {
          expr: '\\text{Đọc bảng TABLE: } f(3) = 4{,}333...\\; (\\frac{13}{3}),\\; f(3{,}5) = 4{,}64,\\; f(4) = 5 \\Rightarrow \\text{Điểm rơi nằm đúng tại biên } x = 3!',
          why: 'Biết chắc điểm rơi $x = 3$, lập tức nhẩm hệ số tách AM-GM: $k \\cdot 3 = \\frac{4}{3} \\Rightarrow k = \\frac{4}{9}$, viết ngay $Q = \\left(\\frac{4}{9}x + \\frac{4}{x}\\right) + \\frac{5}{9}x \\ge \\frac{8}{3} + \\frac{5}{3} = \\frac{13}{3}$!',
        },
      ],
      finalCheck:
        'Kết hợp Casio soi điểm rơi + tách AM-GM tự luận giúp bạn giải Câu V trong đúng $4$ phút mà không bao giờ bị rơi vào bẫy tách sai điểm rơi!',
    },
    rubricTraps: [
      'Để chế độ Radian (**R**) khi bấm tỉ số lượng giác ở Câu IV.1 (-1,0đ trắng tay!).',
      'Quên bấm phím `S⇔D` để đọc dạng phân số chuẩn khi đề yêu cầu kết quả chính xác không làm tròn.',
      'Thử `CALC` đúng giá trị vi phạm ĐKXĐ ($x = 4$ hoặc $x = 9$) khiến máy báo `Math ERROR` rồi hoảng tưởng mình làm sai!',
    ],
    examScaling: {
      soHaNoi:
        'Thành thạo $4$ phím vàng (`CALC`, `TABLE`, `Menu 9`, `SHIFT CALC`) giống như có một trợ lý chấm nháp tức thì ngay trên bàn thi Sở HN.',
      chuyenKhtn:
        'Cực hữu dụng ở Câu 1 KHTN (dò nghiệm đẹp để nhân liên hợp & chia đa thức bậc 3–4) và Câu 4 BĐT (dò nhanh xem dấu "=" rơi ở tâm hay tại biên $(a, b, 0)$!).',
    },
    practiceHints: [
      {
        problem:
          'Khi giải phương trình $x^3 - 4x^2 + x + 6 = 0$, làm sao dùng Casio tách nhanh thành tích các nhân tử bậc nhất mà không phải đoán mò?',
        hint1: 'Vào `Menu 9` $\\to$ `2` (Polynomial) $\\to$ bậc `3`, nhập các hệ số `1, -4, 1, 6`.',
        hint2: 'Máy trả ra $3$ nghiệm $x_1 = -1, x_2 = 2, x_3 = 3 \\Rightarrow$ phân tích ngay thành $(x + 1)(x - 2)(x - 3) = 0$!',
        solution:
          'Bấm `Menu 9 → 2 → 3` nhập `1 = -4 = 1 = 6 =`, máy hiển thị $3$ nghiệm $x = -1, x = 2, x = 3$. Khi trình bày tự luận, ta tách các hạng tử theo nhân tử $(x + 1)$: $x^3 + x^2 - 5x^2 - 5x + 6x + 6 = (x + 1)(x^2 - 5x + 6) = (x + 1)(x - 2)(x - 3) = 0 \\Leftrightarrow x \\in \\{-1; 2; 3\\}$.',
        level: 'Sở HN',
      },
    ],
    linkedLab: {
      labId: 'radicals',
      presetId: 'bay-can-binh-phuong',
      label: 'Thử nghiệm bắt bẫy đại số trong Lab Căn thức',
    },
  },
};
