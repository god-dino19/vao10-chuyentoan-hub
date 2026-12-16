export default {
  id: 'th-7',
  title: 'Đơn biến (Monovariant) & Chiến thuật Trò chơi hai người',
  part: 3,
  subject: 'Tổ hợp',
  level: 'Phân loại 8–10',
  examWeight: '1.5 – 2.0 điểm (Câu IV Vòng 1 & Câu cuối Vòng 2 KHTN)',
  estimatedTime: '20 phút',
  isPlaceholder: false,
  labId: 'comb-monovariant-game',
  labPrompt: 'Đặt đồng xu đầu tiên vào tâm $O$, sau đó chọn vị trí $M$ bất kỳ cho người chơi thứ hai để kiểm nghiệm nước đáp trả đối xứng $M\'$ luôn hợp lệ ($MM\' \\ge 2r$).',
  summary30s: {
    examTarget: 'Câu IV Vòng 1 hoặc Câu cuối Vòng 2 Chuyên KHTN (1.5 – 2.0 điểm)',
    coreIdea: 'Đơn biến là đại lượng thay đổi MỘT CHIỀU NGHIÊM NGẶT trên tập hữu hạn trạng thái khiến quá trình bắt buộc dừng lại; còn trong trò chơi hai người, hãy dùng chiến thuật đối xứng tâm/trục hoặc ghép cặp để luôn có nước đáp trả hợp lệ cho mọi nước đi của đối thủ.',
  },
  symbolGlossary: [
    {
      symbol: 'Đơn biến (Monovariant)',
      meaning: 'Một đại lượng $S$ luôn tăng hẳn ($S_{\\text{mới}} > S_{\\text{cũ}}$) hoặc giảm hẳn ($S_{\\text{mới}} < S_{\\text{cũ}}$) sau mỗi bước biến đổi.',
      example: 'Mỗi lần đổi dấu một hàng có tổng $T < 0$, tổng toàn bảng tăng thêm $-2T > 0$ (tăng ngặt).',
    },
    {
      symbol: 'Chiến thuật đối xứng',
      meaning: 'Người đi trước chiếm vị trí trung tâm (tâm đối xứng $O$), sau đó luôn đi nước đối xứng $M\'$ với nước $M$ vừa đi của đối thủ.',
      example: 'Đặt đồng xu đầu tiên tại tâm bàn tròn; đối thủ đặt ở $(x; y)$ thì mình đặt ở $(-x; -y)$.',
    },
  ],
  warmupExample: {
    title: 'Ví dụ Khởi động (Level 1): Trò chơi bốc sỏi $10$ viên',
    statement: 'An và Bình luân phiên bốc sỏi từ đống $10$ viên, mỗi lượt được bốc $1$ hoặc $2$ viên, ai bốc viên cuối cùng sẽ thắng. An đi trước, ai có chiến thuật luôn thắng?',
    steps: [
      'An (người đi trước) có chiến thuật thắng. Lượt đầu An bốc đúng $1$ viên, để lại đống sỏi còn $9$ viên (chia hết cho $3$).',
      'Kể từ đó, với MỌI nước đi hợp lệ của Bình: nếu Bình bốc $k$ viên ($k \\in \\{1, 2\\}$), An lập tức bốc $3 - k$ viên ($3 - k \\in \\{1, 2\\}$).',
      'Như vậy sau mỗi cặp lượt (Bình + An), số sỏi giảm đúng $3$ viên, luôn đưa về bội của $3$: $9 \\to 6 \\to 3 \\to 0$.',
      'Khi đến lượt An đưa về $0$ viên, An chính là người bốc viên sỏi cuối cùng và thắng cuộc.',
    ],
  },
  mustProveBox: [
    'Với Đơn biến, bắt buộc đủ 3 ý: (1) Định nghĩa công thức $S$, (2) Chứng minh $S$ tăng/giảm NGẶT (không dùng $\\ge$), (3) Chứng minh tập giá trị/trạng thái là HỮU HẠN.',
    'Với Trò chơi hai người, chiến thuật thắng phải mô tả cách đáp trả cho MỌI nước đi hợp lệ của đối thủ, và bắt buộc chứng minh nước đáp trả không đè lên quân cũ ($MM\' = 2OM \\ge 2r$).',
  ],
  mistakeCompare: [
    {
      wrong: 'Chọn đại lượng $S$ chỉ chứng minh được $S_{\\text{mới}} \\ge S_{\\text{cũ}}$ rồi kết luận quá trình dừng lại.',
      right: 'Phải chứng minh $S_{\\text{mới}} > S_{\\text{cũ}}$ (nghiêm ngặt) để đảm bảo không một trạng thái nào lặp lại $2$ lần.',
    },
    {
      wrong: 'Trong trò chơi đặt đồng xu lên bàn tròn, chỉ nói "An đặt đối xứng $M\'$ qua $O$" mà quên kiểm tra $MM\' \\ge 2r$.',
      right: 'Chứng minh $OM \\ge 2r \\implies MM\' = 2OM \\ge 4r > 2r$, nên hai đồng xu vừa đặt không đè lên nhau.',
    },
  ],
  callouts: [
    {
      type: 'intuition',
      title: '1. Trực giác cốt lõi',
      content:
        'Đơn biến giống như một chiếc đồng hồ cát chỉ chảy về một chiều (tăng ngặt hoặc giảm ngặt) trên một tập trạng thái hữu hạn, buộc quá trình biến đổi phải dừng lại. Trong trò chơi hai người, thay vì vét cạn mọi kịch bản nước đi, người chiến thắng dựng sẵn phép đối xứng hoặc ghép cặp để biến mọi nước đi của đối phương thành phép thử có lời đáp trả tất yếu.',
    },
    {
      type: 'theorem',
      title: '2. Từ khóa cốt lõi & Lập luận bắt buộc chặt chẽ',
      content:
        '- **Từ khóa:** Đại lượng đơn biến tăng/giảm nghiêm ngặt, tập trạng thái hữu hạn (hoặc nguyên không âm bị chặn dưới), bất biến chẵn–lẻ ($\\bmod\\ 2$), chiến thuật đối xứng tâm/trục, chiến thuật ghép cặp, quy nạp lùi trạng thái thắng–thua.\n' +
        '- **3 vế bắt buộc khi dùng Đơn biến:** (1) Định nghĩa công thức của đại lượng $S$; (2) Chứng minh $S$ thay đổi **nghiêm ngặt** ($S_{\\text{mới}} > S_{\\text{cũ}}$ hoặc $<$, không dùng $\\ge$) sau mỗi bước; (3) Chứng minh tập giá trị của $S$ (hoặc số cấu hình phân biệt) là **hữu hạn** (hoặc $S \\in \\mathbb{N}$ và giảm ngặt).\n' +
        '- **Trò chơi hai người:** Bắt buộc chứng minh nước đáp trả luôn **tồn tại, hợp lệ** và **không tự chồng lên nước vừa đi của đối phương**.',
    },
    {
      type: 'mindset',
      title: '3. Dấu hiệu nhận diện & Mẹo chọn đại lượng',
      content:
        '- **Đơn biến:** Đề hỏi *"quá trình có kết thúc sau hữu hạn bước không?"* hoặc quy luật đổi trạng thái gắn với dấu bất đẳng thức (chỉ đổi khi tổng âm, khi $a > b$). Mẹo chọn $S$: tổng tất cả các số trên bảng, tổng bình phương $\\sum a_i^2$, hoặc số cặp nghịch thế.\n' +
        '- **Trò chơi hai người:** Hai bạn An và Bình luân phiên điền số, bốc sỏi, gạch ô hoặc đặt quân trên bàn đối xứng $\\Rightarrow$ bàn có tâm/trục đối xứng thì ưu tiên **chiến thuật đối xứng**; tập ô/số chia đôi được thành từng cặp rời nhau thì dùng **ghép cặp**; bốc sỏi giới hạn bước thì xét từ trạng thái cuối lùi về để tìm chu kỳ số dư.',
    },
    {
      type: 'warning',
      title: '4. Bẫy mất điểm oan phòng thi KHTN',
      content:
        '- **Chọn đại lượng chỉ không tăng/không giảm ($S_{\\text{mới}} \\ge S_{\\text{cũ}}$):** Nếu có khả năng $S_{\\text{mới}} = S_{\\text{cũ}}$, quá trình có thể lặp lại trạng thái cũ vô hạn lần.\n' +
        '- **Quên kiểm tra hai nước đối xứng không đè lên nhau:** Trong trò chơi đặt đồng xu/hình học, sau khi chiếm tâm $O$, phải chứng minh khoảng cách $MM\' = 2\\cdot OM \\ge 2r$ để quân đáp trả tại $M\'$ không đè lên chính quân đối phương vừa đặt tại $M$.',
    },
  ],
  examples: [
    {
      id: 'th7-ex1',
      title: 'Ví dụ 1 (Đơn biến – Đổi dấu bảng số)',
      statement:
        'Cho bảng vuông kích thước $n \\times n$ gồm $n^2$ số thực bất kỳ. Ở mỗi bước, ta được phép chọn một hàng hoặc một cột có tổng các số âm và đổi dấu toàn bộ các số trong hàng (hoặc cột) đó. Chứng minh rằng sau một số hữu hạn bước, quá trình sẽ dừng lại (khi đó mọi hàng và mọi cột đều có tổng không âm).',
      hint: 'Đặt $S$ là tổng tất cả $n^2$ số trên bảng; chứng minh $S$ tăng nghiêm ngặt sau mỗi bước và số cấu hình bảng là hữu hạn ($\\le 2^{n^2}$).',
      solution:
        '**1. Đặt đại lượng đơn biến:** Gọi $S$ là tổng của tất cả $n^2$ số hiện có trên bảng.\n\n' +
        '**2. Chứng minh tăng nghiêm ngặt:** Giả sử tại một bước ta chọn một hàng (hoặc cột) có tổng các số là $T < 0$. Khi đổi dấu toàn bộ $n$ số trong hàng (hoặc cột) này, tổng riêng của nó chuyển từ $T$ thành $-T$, còn các ô ngoài hàng (cột) đó giữ nguyên giá trị. Tổng mới của bảng là:\n' +
        '$$S_{\\text{mới}} = S - T + (-T) = S - 2T.$$\n' +
        'Do $T < 0$ nên $-2T > 0$, suy ra $S_{\\text{mới}} > S$ (tổng $S$ tăng nghiêm ngặt sau mỗi bước).\n\n' +
        '**3. Chứng minh số trạng thái hữu hạn:** Tại mỗi ô $(i, j)$ có số ban đầu là $a_{ij}$, sau bất kỳ bao nhiêu lần đổi dấu thì giá trị tại ô này chỉ có thể là $a_{ij}$ hoặc $-a_{ij}$. Vì bảng có $n^2$ ô, số bảng số khác nhau có thể tạo thành không vượt quá $2^{n^2}$.\n\n' +
        '**Kết luận:** Vì $S$ tăng nghiêm ngặt sau mỗi bước nên không một trạng thái nào của bảng có thể xuất hiện hai lần. Do số trạng thái hữu hạn, quá trình bắt buộc dừng lại sau tối đa $2^{n^2}$ bước; khi dừng lại, không còn hàng hay cột nào có tổng âm.',
      whyBox:
        'Tại sao trong bài đổi dấu bảng số lại chọn $S$ = tổng tất cả $n^2$ số trên bảng làm đơn biến? Vì khi đổi dấu cả 1 hàng có tổng $T < 0$, tổng của bảng tăng thêm $-2T > 0$ — chỉ cần viết $1$ dòng là thấy ngay tính tăng ngặt! Đồng thời mỗi ô chỉ có $2$ khả năng ($a_{ij}$ hoặc $-a_{ij}$), nên số trạng thái $\\le 2^{n^2}$ hữu hạn, khóa chặt bài toán.',
    },
    {
      id: 'th7-ex2',
      title: 'Ví dụ 2 (Trò chơi hai người – Chiến thuật đối xứng tâm)',
      statement:
        'An và Bình cùng chơi trò đặt các đồng xu hình tròn giống hệt nhau có bán kính $1\\text{ cm}$ lên mặt bàn hình tròn bán kính $10\\text{ cm}$. Hai bạn lần lượt đặt mỗi lượt một đồng xu nằm trọn trong (hoặc chạm biên) mặt bàn, sao cho phần trong của đồng xu mới không giao với phần trong của bất kỳ đồng xu nào đã đặt trước đó. Ai đến lượt không đặt được nữa sẽ thua. Nếu An đi trước, ai là người có chiến thuật luôn thắng?',
      hint: 'An đặt đồng xu đầu tiên tại tâm $O$ của mặt bàn; từ đó mọi nước đi tâm $M$ của Bình đều có nước đáp trả đối xứng $M\'$ qua $O$. Kiểm tra $OM \\ge 2$!',
      solution:
        '**1. Khẳng định và nước mở màn:** An (người đi trước) luôn có chiến thuật thắng. Ở lượt đầu tiên, An đặt đồng xu thứ nhất có tâm trùng đúng vào tâm $O$ của mặt bàn. Vì $1 \\le 10$, nước đi này hợp lệ.\n\n' +
        '**2. Chiến thuật đáp trả:** Kể từ lượt thứ hai, mỗi khi Bình đặt được một đồng xu hợp lệ có tâm tại $M$, An đặt ngay đồng xu tiếp theo có tâm tại điểm $M\'$ đối xứng với $M$ qua $O$.\n\n' +
        '**3. Kiểm tra tính hợp lệ của nước đáp trả:**\n' +
        '- Vì đồng xu của Bình nằm trong mặt bàn và không giao phần trong với đồng xu tâm $O$, ta có $2 \\le OM \\le 9$. Khi đó $OM\' = OM \\le 9$ nên đồng xu tâm $M\'$ nằm trọn trong bàn, và $OM\' \\ge 2$ nên không đè lên đồng xu tâm $O$.\n' +
        '- Khoảng cách giữa tâm hai đồng xu vừa đặt là $MM\' = 2\\cdot OM \\ge 4 > 2$, nên đồng xu tâm $M\'$ không đè lên chính đồng xu tâm $M$ mà Bình vừa đặt.\n' +
        '- Các đồng xu trước đó được An đặt thành từng cặp đối xứng qua $O$: nếu đồng xu tâm $M\'$ giao phần trong với một đồng xu cũ tâm $P$ ($P \\neq O$) thì đồng xu tâm $M$ cũng giao phần trong với đồng xu đối xứng tâm $P\'$ ($M P\' = M\' P < 2$), trái với giả thiết Bình đã đi nước hợp lệ.\n\n' +
        '**Kết luận:** Tổng diện tích các đồng xu không vượt quá diện tích mặt bàn (tối đa $100$ đồng xu) nên trò chơi phải kết thúc sau hữu hạn lượt. Vì An luôn đáp trả được mọi nước đi hợp lệ của Bình, Bình chắc chắn là người đầu tiên hết nước đi và thua cuộc.',
      whyBox:
        'Tại sao nước mở màn của An bắt buộc phải đặt đồng xu đầu tiên đúng vào **tâm $O$** của bàn tròn? Vì nếu An đặt lệch tâm $O$, Bình sẽ là người chiếm lấy tâm $O$ (hoặc phá vỡ phép đối xứng), khi đó An không thể dùng chiến thuật đối xứng tâm nữa. Chiếm tâm $O$ ngay nước đầu tiên biến phần còn lại của bàn tròn thành một miền đối xứng hoàn hảo qua $O$!',
    },
  ],
  quickQuiz: {
    title: 'Phản xạ nhanh 1-chạm: Đơn biến & Trò chơi',
    subtitle: 'Phân biệt đơn biến vs bất biến và tìm chiến thuật thắng',
    questions: [
      {
        id: 'th7-q1',
        prompt: 'Trên một vòng tròn ghi $10$ số nguyên, mỗi bước cho phép cộng thêm $1$ vào hai số đứng cạnh nhau. Có dùng đơn biến để chứng minh các số không bao giờ bằng nhau được không?',
        options: [
          'Có, dùng tổng các số làm đơn biến tăng ngặt',
          'Không dùng đơn biến vì quá trình lặp vô hạn được; phải dùng bất biến là tổng đan dấu $a_1 - a_2 + a_3 - \\dots - a_{10}$',
          'Dùng cực hạn cho số lớn nhất',
          'Dùng nguyên lý Dirichlet',
        ],
        correctIndex: 1,
        explanation: 'Tổng đan dấu không đổi sau mỗi bước; nếu ban đầu tổng đan dấu khác $0$ thì không thể đưa tất cả về bằng nhau (khi đó tổng đan dấu $= 0$).',
      },
      {
        id: 'th7-q2',
        prompt: 'An và Bình chơi bốc sỏi từ một đống $2026$ viên, mỗi lượt bốc $1, 2$ hoặc $3$ viên, ai bốc viên cuối thắng. An đi trước phải bốc bao nhiêu viên để nắm chắc phần thắng?',
        options: ['Bốc $1$ viên', 'Bốc $2$ viên', 'Bốc $3$ viên', 'Bình luôn thắng'],
        correctIndex: 1,
        explanation: 'An bốc $2$ viên để đưa về $2024$ chia hết cho $4$; sau mỗi lượt Bình bốc $k$ viên ($1 \\le k \\le 3$) thì An bốc $4 - k$ viên.',
      },
      {
        id: 'th7-q3',
        prompt: 'Trên bàn cờ $8 \\times 8$, An và Bình lần lượt đặt quân domino $1 \\times 2$ không đè lên nhau, ai hết chỗ đặt trước thì thua. An đi trước có đặt vào tâm đối xứng của bàn cờ được không?',
        options: [
          'Đặt được một quân domino vào đúng 2 ô giữa, sau đó Bình đi thế nào An đi đối xứng tâm qua tâm bàn cờ',
          'Không được vì bàn cờ $8 \\times 8$ có $4$ ô ở giữa',
          'Bình luôn thắng bằng cách đặt đối xứng tâm',
          'Trò chơi hòa',
        ],
        correctIndex: 2,
        explanation: 'Bàn cờ $8 \\times 8$ có tâm đối xứng nằm tại giao điểm 4 ô giữa (không có ô tâm duy nhất), nên người đi sau (Bình) luôn đặt quân domino đối xứng tâm với An để thắng!',
      },
    ],
  },
  exercises: [
    {
      id: 'th7-bt1',
      title: 'Bài 1 (Đơn biến số cặp nghịch thế khi sắp xếp)',
      source: 'Bài tập chuẩn KHTN',
      statement: `Cho $n$ học sinh xếp thành một hàng ngang với chiều cao đôi một khác nhau. Mỗi bước, nếu có hai học sinh đứng kề nhau mà người đứng trước cao hơn người đứng sau, ta đổi chỗ hai học sinh đó. Chứng minh quá trình này phải dừng lại sau hữu hạn bước.`,
      hints: [
        'Định nghĩa "cặp nghịch thế" là một cặp $(i, j)$ với $i < j$ nhưng học sinh ở vị trí $i$ cao hơn học sinh ở vị trí $j$.',
        'Chứng minh mỗi lần đổi chỗ hai người kề nhau sai thứ tự làm số cặp nghịch thế giảm đi đúng $1$ đơn vị.',
      ],
      solution: `**Bước 1 (Đặt đơn biến):**
Gọi $S$ là số cặp học sinh $(A, B)$ đứng sai thứ tự (tức $A$ đứng trước $B$ nhưng $A$ cao hơn $B$).

**Bước 2 (Chứng minh giảm nghiêm ngặt):**
Giả sử ở một bước ta đổi chỗ hai học sinh đứng kề nhau $X$ (trước) và $Y$ (sau) với $X$ cao hơn $Y$:
- Thứ tự tương đối của $X$ và $Y$ đối với mọi học sinh khác không thay đổi, nên số cặp nghịch thế liên quan đến người thứ ba giữ nguyên.
- Riêng cặp $(X, Y)$ trước khi đổi chỗ là một cặp nghịch thế (vì $X$ đứng trước $Y$ và $X$ cao hơn $Y$), sau khi đổi chỗ thành $(Y, X)$ thì không còn là cặp nghịch thế nữa.
Do đó $S_{\\text{mới}} = S_{\\text{cũ}} - 1 < S_{\\text{cũ}}$ (giảm nghiêm ngặt).

**Bước 3 (Chặn dưới hữu hạn):**
Vì $S \\in \\mathbb{N}$ và $0 \\le S \\le \\binom{n}{2}$, quá trình bắt buộc phải dừng lại sau tối đa $\\binom{n}{2}$ bước.`,
    },
    {
      id: 'th7-bt2',
      title: 'Bài 2 (Trò chơi ghép cặp đối xứng trên hình chữ nhật)',
      source: 'Đề luyện thi Chuyên KHTN',
      statement: `An và Bình chơi trò tô màu các ô của bảng $7 \\times 7$ (ban đầu các ô đều trắng). Mỗi lượt, người chơi tô đen $1$ ô vuông $1 \\times 1$ hoặc $1$ quân domino $1 \\times 2$ (nằm ngang hay dọc) gồm các ô còn trắng. Ai đến lượt không tô được nữa thì thua. An đi trước, ai có chiến thuật thắng?`,
      hints: [
        'Bảng $7 \\times 7$ có một ô vuông tâm duy nhất ở chính giữa $(4; 4)$.',
        'An tô đen ô tâm $(4; 4)$ ở lượt đầu tiên, sau đó mỗi khi Bình tô $1$ ô hoặc $1$ domino, An tô hình đối xứng qua tâm $(4; 4)$.',
      ],
      solution: `**Bước 1 (Nước mở màn):**
An (người đi trước) có chiến thuật luôn thắng. Ở lượt đầu tiên, An tô đen ô vuông $1 \\times 1$ nằm ở chính giữa bảng (hàng $4$, cột $4$).

**Bước 2 (Chiến thuật đáp trả cho mọi nước đi của Bình):**
Kể từ lượt thứ hai, mỗi khi Bình tô một ô $1 \\times 1$ (hoặc một quân domino $1 \\times 2$) hợp lệ ở phần bảng còn lại, An lập tức tô ô $1 \\times 1$ (hoặc quân domino $1 \\times 2$) đối xứng với nước đi của Bình qua tâm ô $(4; 4)$.

**Bước 3 (Kiểm tra tính hợp lệ và kết thúc):**
- Vì ô tâm $(4; 4)$ đã được An tô từ đầu, mọi nước đi của Bình đều nằm ngoài ô tâm, nên hình đối xứng qua tâm không thể trùng vào chính nước đi của Bình và cũng chưa từng bị tô trước đó (do tính đối xứng được bảo toàn sau mỗi cặp lượt).
- Bảng chỉ có $49$ ô hữu hạn nên trò chơi phải kết thúc. Bình luôn là người hết nước đi trước và thua cuộc.`,
    },
  ],
  mindMap: {
    nodes: [
      { id: 'root', label: 'Đơn biến & Trò chơi 2 người', level: 0, x: 320, y: 20 },
      { id: 'n1', label: 'Đơn biến (Monovariant)', level: 1, x: 100, y: 140 },
      { id: 'n2', label: 'Trò chơi 2 người', level: 1, x: 340, y: 140 },
      { id: 'n3', label: 'Bẫy mất điểm', level: 1, x: 580, y: 140 },
      { id: 'n1-1', label: 'S tăng/giảm NGẶT + Trạng thái hữu hạn', level: 2, x: 40, y: 260 },
      { id: 'n2-1', label: 'Đối xứng tâm/trục, Ghép cặp, Lùi mod', level: 2, x: 320, y: 260 },
      { id: 'n3-1', label: 'Quên kiểm tra MM\' ≥ 2r', level: 2, x: 580, y: 260 },
    ],
    edges: [
      { id: 'e1', source: 'root', target: 'n1' },
      { id: 'e2', source: 'root', target: 'n2' },
      { id: 'e3', source: 'root', target: 'n3' },
      { id: 'e4', source: 'n1', target: 'n1-1' },
      { id: 'e5', source: 'n2', target: 'n2-1' },
      { id: 'e6', source: 'n3', target: 'n3-1' },
    ],
  },
};
