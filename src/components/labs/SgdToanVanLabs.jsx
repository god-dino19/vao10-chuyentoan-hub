import { useState } from 'react';
import { AlertTriangle, Check, Copy, Compass, RotateCcw } from 'lucide-react';

/** 9. trig-elevation: Mô phỏng Góc nâng & Góc hạ (so-18) */
export function TrigElevationLab() {
  const [alpha, setAlpha] = useState(42);
  const [beta, setBeta] = useState(25);
  const [distM, setDistM] = useState(50);
  const [showTrap, setShowTrap] = useState(false);

  const eyeY = 175;
  const xObs = 70;
  const xBldg = 300;
  const dx = xBldg - xObs;

  const hUp = distM * Math.tan((alpha * Math.PI) / 180);
  const hDown = distM * Math.tan((beta * Math.PI) / 180);
  const totalH = hUp + hDown;

  const pxPerM = 1.65;
  const topY = Math.max(25, eyeY - Math.min(145, hUp * pxPerM));
  const botY = Math.min(255, eyeY + Math.min(75, hDown * pxPerM));

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Lab Góc nâng &amp; Góc hạ (Tỉ số lượng giác thực tế)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Cả góc nâng α và góc hạ β đều đo so với tia nằm ngang nét đứt!
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setAlpha(42);
            setBeta(25);
            setDistM(50);
            setShowTrap(false);
          }}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Đặt lại</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 380 270" className="w-full rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
          {/* Mặt đất */}
          <line x1="20" y1={botY} x2="360" y2={botY} stroke="#94A3B8" strokeWidth="2" />
          {/* Tòa nhà */}
          <rect x={xBldg} y={topY} width="34" height={botY - topY} fill="rgba(2, 132, 199, 0.14)" stroke="#0284C7" strokeWidth="2" />
          {/* Người quan sát */}
          <line x1={xObs} y1={eyeY} x2={xObs} y2={botY} stroke="#065F46" strokeWidth="3" />
          <circle cx={xObs} cy={eyeY - 6} r="5" fill="#065F46" />
          {/* Tia nằm ngang chuẩn */}
          <line x1={xObs} y1={eyeY} x2={xBldg} y2={eyeY} stroke="#065F46" strokeWidth="2" strokeDasharray="5 3" />
          {/* Tia nhìn lên & xuống */}
          <line x1={xObs} y1={eyeY} x2={xBldg} y2={topY} stroke="#D97706" strokeWidth="2.2" />
          <line x1={xObs} y1={eyeY} x2={xBldg} y2={botY} stroke="#BE123C" strokeWidth="2.2" />

          {/* Nhãn góc nâng & hạ */}
          <text x={xObs + 45} y={eyeY - 12} fontSize="11" fontWeight="bold" fill="#D97706">
            α = {alpha}° (nâng)
          </text>
          <text x={xObs + 45} y={eyeY + 18} fontSize="11" fontWeight="bold" fill="#BE123C">
            β = {beta}° (hạ)
          </text>
          <text x={xObs + dx / 2} y={eyeY - 4} textAnchor="middle" fontSize="10" fontWeight="bold" fill="#065F46">
            Tia nằm ngang ({distM} m)
          </text>

          {showTrap && (
            <g>
              <line x1={xBldg} y1={topY} x2={xObs} y2={topY} stroke="#EF4444" strokeWidth="1.5" strokeDasharray="2 2" />
              <text x={xBldg - 12} y={topY + 26} textAnchor="end" fontSize="10" fontWeight="bold" fill="#EF4444">
                ❌ Không đo góc kề tường đứng!
              </text>
            </g>
          )}
        </svg>

        <div className="space-y-3">
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Góc nâng α = {alpha}°</span>
            <input type="range" min={15} max={68} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="accent-[#D97706]" />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Góc hạ β = {beta}°</span>
            <input type="range" min={10} max={50} value={beta} onChange={(e) => setBeta(Number(e.target.value))} className="accent-[#BE123C]" />
          </label>
          <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
            <span>Khoảng cách ngang d = {distM} m</span>
            <input type="range" min={20} max={100} value={distM} onChange={(e) => setDistM(Number(e.target.value))} className="accent-[#065F46]" />
          </label>

          <label className="inline-flex items-center gap-2 text-xs font-bold text-rose-600 cursor-pointer">
            <input type="checkbox" checked={showTrap} onChange={(e) => setShowTrap(e.target.checked)} className="accent-rose-600" />
            <span>Hiện cảnh báo bẫy nhầm góc kề tường đứng</span>
          </label>

          <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3.5 text-xs font-mono space-y-1">
            <div>Phần trên mắt: d·tan({alpha}°) = {hUp.toFixed(2)} m</div>
            <div>Phần dưới mắt: d·tan({beta}°) = {hDown.toFixed(2)} m</div>
            <div className="text-sm font-extrabold text-[#065F46] dark:text-emerald-300">
              Tổng chiều cao H = {totalH.toFixed(2)} m
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** 10. arc-sector-rotation: Vành khuyên & Phép quay Đa giác đều (so-19a, so-19b) */
export function ArcSectorRotationLab() {
  const [tab, setTab] = useState('wiper'); // wiper | polygon
  const [R, setR] = useState(50);
  const [r, setRSmall] = useState(20);
  const [sweep, setSweep] = useState(120);

  const [sides, setSides] = useState(6);
  const [rotDeg, setRotDeg] = useState(60);
  const [clockwise, setClockwise] = useState(true);

  const safeR = Math.min(r, R - 5);
  const area = (Math.PI * (R * R - safeR * safeR) * sweep) / 360;
  const wrongArea = (Math.PI * (R - safeR) * (R - safeR) * sweep) / 360;
  const arcLen = (Math.PI * R * sweep) / 180;

  // Wiper SVG path
  const cx = 145;
  const cy = 185;
  const scale = 2.2;
  const radOut = R * scale;
  const radIn = safeR * scale;
  const startRad = (-90 - sweep / 2) * (Math.PI / 180);
  const endRad = (-90 + sweep / 2) * (Math.PI / 180);
  const x1o = cx + radOut * Math.cos(startRad);
  const y1o = cy + radOut * Math.sin(startRad);
  const x2o = cx + radOut * Math.cos(endRad);
  const y2o = cy + radOut * Math.sin(endRad);
  const x1i = cx + radIn * Math.cos(startRad);
  const y1i = cy + radIn * Math.sin(startRad);
  const x2i = cx + radIn * Math.cos(endRad);
  const y2i = cy + radIn * Math.sin(endRad);
  const largeArc = sweep > 180 ? 1 : 0;
  const wiperPath = `M ${x1i} ${y1i} L ${x1o} ${y1o} A ${radOut} ${radOut} 0 ${largeArc} 1 ${x2o} ${y2o} L ${x2i} ${y2i} A ${radIn} ${radIn} 0 ${largeArc} 0 ${x1i} ${y1i} Z`;

  // Regular polygon points
  const polyPts = (degOffset) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const ang = ((i * 360) / sides - 90 + degOffset) * (Math.PI / 180);
      pts.push({ x: 140 + 88 * Math.cos(ang), y: 135 + 88 * Math.sin(ang) });
    }
    return pts;
  };
  const stepAngle = 360 / sides;
  const signedDeg = clockwise ? rotDeg : -rotDeg;
  const isCoincident = rotDeg % stepAngle === 0;

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#065F46]" />
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Lab Hình quạt – Vành khuyên &amp; Phép quay Đa giác đều
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setTab('wiper')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              tab === 'wiper' ? 'bg-[#065F46] text-white border-[#065F46]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
            }`}
          >
            Cần gạt nước / Vành khuyên (so-19a)
          </button>
          <button
            type="button"
            onClick={() => setTab('polygon')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              tab === 'polygon' ? 'bg-[#065F46] text-white border-[#065F46]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
            }`}
          >
            Phép quay Đa giác đều (so-19b)
          </button>
        </div>
      </div>

      {tab === 'wiper' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 290 215" className="w-full max-w-xs mx-auto rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
            <path d={wiperPath} fill="rgba(2, 132, 199, 0.22)" stroke="#0284C7" strokeWidth="2.2" />
            <circle cx={cx} cy={cy} r="4" fill="#065F46" />
            <line x1={cx} y1={cy} x2={x1o} y2={y1o} stroke="#94A3B8" strokeDasharray="3 3" />
            <line x1={cx} y1={cy} x2={x2o} y2={y2o} stroke="#94A3B8" strokeDasharray="3 3" />
          </svg>
          <div className="space-y-3">
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Bán kính ngoài R = {R} cm</span>
              <input type="range" min={25} max={60} value={R} onChange={(e) => setR(Number(e.target.value))} className="accent-[#0284C7]" />
            </label>
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Bán kính trong r = {safeR} cm</span>
              <input type="range" min={5} max={R - 5} value={safeR} onChange={(e) => setRSmall(Number(e.target.value))} className="accent-[#D97706]" />
            </label>
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Góc quét n = {sweep}°</span>
              <input type="range" min={30} max={180} step={5} value={sweep} onChange={(e) => setSweep(Number(e.target.value))} className="accent-[#065F46]" />
            </label>
            <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 p-3 text-xs font-mono space-y-1">
              <div>Độ dài cung ngoài l = {arcLen.toFixed(1)} cm</div>
              <div className="font-bold text-[#065F46] dark:text-emerald-300">
                ✅ S = π(R² − r²)·n/360 = {area.toFixed(1)} cm²
              </div>
              <div className="text-rose-600">
                ❌ Bẫy sai π(R − r)²·n/360 = {wrongArea.toFixed(1)} cm²
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <svg viewBox="0 0 280 265" className="w-64 h-60 mx-auto rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C]">
            <circle cx="140" cy="135" r="88" fill="none" stroke="#CBD5E1" strokeDasharray="3 3" />
            <polygon
              points={polyPts(0).map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke="#94A3B8"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />
            <polygon
              points={polyPts(signedDeg).map((p) => `${p.x},${p.y}`).join(' ')}
              fill={isCoincident ? 'rgba(6, 95, 70, 0.22)' : 'rgba(217, 119, 6, 0.18)'}
              stroke={isCoincident ? '#065F46' : '#D97706'}
              strokeWidth="2.5"
            />
            <circle cx="140" cy="135" r="4" fill="#065F46" />
          </svg>
          <div className="space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { n: 3, name: 'Tam giác đều' },
                { n: 4, name: 'Hình vuông' },
                { n: 5, name: 'Ngũ giác đều' },
                { n: 6, name: 'Lục giác đều' },
              ].map((item) => (
                <button
                  key={item.n}
                  type="button"
                  onClick={() => setSides(item.n)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                    sides === item.n ? 'bg-[#065F46] text-white border-[#065F46]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setClockwise(true)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${clockwise ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'border-slate-200'}`}
              >
                Thuận chiều KĐH
              </button>
              <button
                type="button"
                onClick={() => setClockwise(false)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${!clockwise ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'border-slate-200'}`}
              >
                Ngược chiều KĐH
              </button>
            </div>
            <label className="flex flex-col gap-1 text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Góc quay α = {rotDeg}° (bước khớp: 360°/{sides} = {stepAngle}°)</span>
              <input type="range" min={0} max={360} step={5} value={rotDeg} onChange={(e) => setRotDeg(Number(e.target.value))} className="accent-[#065F46]" />
            </label>
            <div className={`rounded-xl p-3 text-xs font-bold border ${isCoincident ? 'bg-emerald-50 border-emerald-300 text-[#065F46]' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
              {isCoincident
                ? `α = ${rotDeg}° là bội của ${stepAngle}° ⇒ Đa giác tự khớp khít lên chính nó!`
                : `Chưa khớp (cần bội của ${stepAngle}°).`}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

const VAN_TOPICS = {
  ai: {
    label: 'Công nghệ & AI',
    khop1: [
      'Tôi hoàn toàn đồng tình với quan điểm rằng công nghệ AI là công cụ hỗ trợ chứ không thể thay thế tư duy phản biện của con người.',
      'Thông điệp sâu sắc nhất từ văn bản là lời nhắc nhở thế hệ trẻ phải làm chủ công nghệ bằng trí tuệ và bản sắc riêng.',
    ],
    khop2: [
      'Thứ nhất, AI chỉ tổng hợp dữ liệu có sẵn; nếu người trẻ ỷ lại, năng lực tự đặt câu hỏi và sáng tạo sẽ bị thui chột. Thứ hai, máy móc không có trải nghiệm cảm xúc và trách nhiệm đạo đức để đưa ra quyết định nhân văn.',
      'Bởi lẽ trong kỷ nguyên số, giá trị của mỗi cá nhân nằm ở khả năng kiểm chứng thông tin và kết nối tri thức liên ngành, điều mà thuật toán không thể tự làm thay.',
    ],
    khop3: [
      'Từ nhận thức đó, tôi tự đặt quy tắc "tự nháp 15 phút" trước mọi bài toán khó và chỉ dùng AI để đối chiếu kiểm tra lại lập luận của mình.',
      'Bản thân tôi rèn thói quen kiểm chứng ít nhất hai nguồn tin cậy trước khi chia sẻ bất kỳ thông tin nào lên mạng xã hội.',
    ],
  },
  family: {
    label: 'Gia đình & Yêu thương',
    khop1: [
      'Tôi đồng tình rằng sự lắng nghe chân thành chính là sợi dây bền chặt nhất giữ gìn hơi ấm gia đình.',
      'Bài học thấm thía nhất từ văn bản là đừng đợi đến khi quá muộn mới nói lời cảm ơn và sẻ chia với người thân.',
    ],
    khop2: [
      'Trước hết, khoảng cách thế hệ khiến cha mẹ và con cái dễ hiểu lầm nếu chỉ im lặng hoặc áp đặt. Hơn nữa, những áp lực học tập ngoài xã hội chỉ thực sự được xoa dịu khi gia đình là điểm tựa an toàn.',
      'Bởi lẽ yêu thương không phải là điều hiển nhiên; nó cần được nuôi dưỡng mỗi ngày bằng sự tôn trọng và thấu cảm từ hai phía.',
    ],
    khop3: [
      'Mỗi tối, tôi dành trọn 20 phút cất điện thoại để trò chuyện cùng bố mẹ trong bữa cơm và chủ động phụ giúp việc nhà.',
      'Khi có bất đồng quan điểm, tôi chọn cách nói ra cảm xúc bình tĩnh thay vì đóng cửa im lặng.',
    ],
  },
  resilience: {
    label: 'Bản lĩnh tuổi 15',
    khop1: [
      'Tôi hoàn toàn đồng tình: thất bại tạm thời không định nghĩa giá trị của bạn, cách bạn đứng dậy mới quyết định điều đó.',
      'Thông điệp cốt lõi gửi tới tuổi 15 là hãy dám bước ra khỏi vùng an toàn nhưng phải chuẩn bị bằng nỗ lực thực chất.',
    ],
    khop2: [
      'Một mặt, áp lực điểm số dễ khiến học sinh tự ti khi vấp ngã lần đầu. Mặt khác, chính những lần giải sai và tự sửa lại là lúc tư duy trưởng thành nhanh nhất.',
      'Vì bản lĩnh không đến từ sự may mắn nhất thời mà được tôi luyện qua kỷ luật tự giác mỗi ngày.',
    ],
    khop3: [
      'Trong giai đoạn ôn thi vào 10, tôi lập "Sổ tay lỗi sai" để ghi lại từng lỗi nhầm lẫn và tự giải lại sau 3 ngày.',
      'Tôi cam kết hoàn thành trọn vẹn mục tiêu nhỏ mỗi ngày thay vì học dồn vào phút chót.',
    ],
  },
  environment: {
    label: 'Môi trường sống',
    khop1: [
      'Tôi đồng tình rằng bảo vệ môi trường không phải việc của riêng ai mà bắt đầu từ thói quen nhỏ của từng công dân.',
      'Bài học lớn nhất mà văn bản gợi mở là con người chỉ có thể phát triển bền vững khi biết sống hài hòa với thiên nhiên.',
    ],
    khop2: [
      'Thứ nhất, rác thải nhựa tích tụ từng ngày đang đe dọa trực tiếp chuỗi thức ăn và sức khỏe cộng đồng. Thứ hai, thiên nhiên có giới hạn chịu đựng; khi hệ sinh thái tổn thương, con người phải gánh hậu quả nặng nề.',
      'Bởi lẽ một hành động xanh tuy nhỏ bé nhưng khi nhân lên trong cộng đồng sẽ tạo thành sức mạnh thay đổi thực sự.',
    ],
    khop3: [
      'Tôi duy trì thói quen mang bình nước cá nhân đến lớp, phân loại rác tại nguồn và hạn chế tối đa túi ni-lông dùng một lần.',
      'Tôi cùng nhóm bạn tổ chức thu gom pin cũ và giấy vụn cuối tuần tại trường để gây quỹ trồng cây xanh.',
    ],
  },
};

/** 11. van-2tier-builder: Trình lắp ghép Câu Vận dụng 1,0 điểm (van-17) */
export function Van2TierBuilderLab() {
  const [qType, setQType] = useState('Đồng tình');
  const [topicKey, setTopicKey] = useState('ai');
  const [k1, setK1] = useState(0);
  const [k2, setK2] = useState(0);
  const [k3, setK3] = useState(0);
  const [copied, setCopied] = useState(false);

  const topic = VAN_TOPICS[topicKey];
  const fullText = `${topic.khop1[k1]} ${topic.khop2[k2]} ${topic.khop3[k3]}`;

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section className="card-hub p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
            Trình lắp ghép Câu Vận dụng 2 Tầng (1,0 điểm)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Lắp 3 khớp chuẩn barem Sở HN: Khớp 1 (0,25đ) + Khớp 2 Nhận thức (0,50đ) + Khớp 3 Hành động đo được (0,25đ)
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['Đồng tình', 'Thông điệp', 'Bài học'].map((qt) => (
          <button
            key={qt}
            type="button"
            onClick={() => setQType(qt)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
              qType === qt ? 'bg-[#BE123C] text-white border-[#BE123C]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
            }`}
          >
            Dạng: {qt}
          </button>
        ))}
        <span className="text-slate-300">|</span>
        {Object.entries(VAN_TOPICS).map(([key, val]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTopicKey(key)}
            className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
              topicKey === key ? 'bg-[#065F46] text-white border-[#065F46]' : 'bg-white dark:bg-[#0B1311] border-slate-200'
            }`}
          >
            {val.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] p-3 space-y-2">
          <div className="font-extrabold text-[#065F46] dark:text-emerald-300">Khớp 1: Chốt trực diện (0,25đ)</div>
          {topic.khop1.map((txt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setK1(idx)}
              className={`w-full text-left p-2 rounded-lg border cursor-pointer ${
                k1 === idx ? 'bg-emerald-50 dark:bg-emerald-950/40 border-[#065F46]' : 'border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              {txt}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] p-3 space-y-2">
          <div className="font-extrabold text-[#0284C7] dark:text-sky-300">Khớp 2: Lí lẽ Nhận thức (0,50đ)</div>
          {topic.khop2.map((txt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setK2(idx)}
              className={`w-full text-left p-2 rounded-lg border cursor-pointer ${
                k2 === idx ? 'bg-sky-50 dark:bg-sky-950/40 border-[#0284C7]' : 'border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              {txt}
            </button>
          ))}
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-[#1E322C] p-3 space-y-2">
          <div className="font-extrabold text-[#D97706] dark:text-amber-300">Khớp 3: Hành động đo được (0,25đ)</div>
          {topic.khop3.map((txt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setK3(idx)}
              className={`w-full text-left p-2 rounded-lg border cursor-pointer ${
                k3 === idx ? 'bg-amber-50 dark:bg-amber-950/40 border-[#D97706]' : 'border-slate-200 dark:border-[#1E322C]'
              }`}
            >
              {txt}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#F6F7F4] dark:bg-[#0B1311] border border-slate-200 dark:border-[#1E322C] p-4 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-200">
            Đoạn trả lời hoàn chỉnh (Dạng {qType} — 1,00 điểm):
          </span>
          <button
            type="button"
            onClick={copyText}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#065F46] text-white text-xs font-bold cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Đã chép' : 'Chép đoạn mẫu'}</span>
          </button>
        </div>
        <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">{fullText}</p>
      </div>
    </section>
  );
}
