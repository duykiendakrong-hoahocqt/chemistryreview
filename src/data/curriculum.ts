import { Chapter, TheoryCard, ChapterExamData, PeriodicElement, ElectrochemicalRow } from '../types';
import { GRADE_10_EXAM_BANK } from './grade10ExamBank';
import { GRADE_11_EXAM_BANK } from './grade11ExamBank';
import { GRADE_12_EXAM_BANK } from './grade12ExamBank';

export const CURRICULUM: Record<number, Chapter[]> = {
  10: [
    { id: '10_1', num: 1, grade: 10, title: 'Cấu tạo nguyên tử', desc: 'Thành phần nguyên tử, hạt nhân, vỏ nguyên tử, orbital nguyên tử (AO) và cấu hình electron.' },
    { id: '10_2', num: 2, grade: 10, title: 'Bảng tuần hoàn các nguyên tố hoá học & Định luật tuần hoàn', desc: 'Cấu tạo bảng tuần hoàn, xu hướng biến thiên tính kim loại, phi kim, bán kính và độ âm điện.' },
    { id: '10_3', num: 3, grade: 10, title: 'Liên kết hoá học', desc: 'Quy tắc octet, liên kết ion, liên kết cộng hóa trị, liên kết hydrogen và tương tác van der Waals.' },
    { id: '10_4', num: 4, grade: 10, title: 'Phản ứng oxi hoá - khử', desc: 'Số oxi hóa, chất khử, chất oxi hóa, cân bằng phản ứng oxi hóa - khử theo phương pháp thăng bằng electron.' },
    { id: '10_5', num: 5, grade: 10, title: 'Năng lượng hoá học', desc: 'Phản ứng tỏa nhiệt, thu nhiệt, biến thiên enthalpy chuẩn (ΔrH°₂₉₈) và enthalpy tạo thành chuẩn (ΔfH°₂₉₈).' },
    { id: '10_6', num: 6, grade: 10, title: 'Tốc độ phản ứng', desc: 'Khái niệm tốc độ phản ứng, các yếu tố ảnh hưởng (nồng độ, nhiệt độ, áp suất, diện tích tiếp xúc, xúc tác).' },
    { id: '10_7', num: 7, grade: 10, title: 'Nguyên tố nhóm halogen', desc: 'Đơn chất halogen (F₂, Cl₂, Br₂, I₂), hydrogen halide, hydrohalic acid và muối halide.' }
  ],
  11: [
    { id: '11_1', num: 1, grade: 11, title: 'Cân bằng hoá học', desc: 'Khái niệm thuận nghịch, cân bằng hóa học, hằng số Kc, nguyên lý Le Chatelier, pH dung dịch.' },
    { id: '11_2', num: 2, grade: 11, title: 'Nitrogen - Sulfur', desc: 'Đơn chất nitrogen, ammonia (NH₃), muối ammonium, nitric acid (HNO₃), sulfur, sulfur dioxide (SO₂), sulfuric acid (H₂SO₄).' },
    { id: '11_3', num: 3, grade: 11, title: 'Đại cương về hoá học hữu cơ', desc: 'Hợp chất hữu cơ, nhóm chức, phổ hồng ngoại (IR), công thức phân tử, đồng phân và danh pháp.' },
    { id: '11_4', num: 4, grade: 11, title: 'Hydrocarbon', desc: 'Alkane, alkene, alkyne và arene (benzene). Cấu trúc, tính chất hóa học và ứng dụng làm nhiên liệu.' },
    { id: '11_5', num: 5, grade: 11, title: 'Dẫn xuất halogen - Alcohol - Phenol', desc: 'Cấu tạo, liên kết hydrogen, phản ứng thế, phản ứng tách và phản ứng đặc trưng của phenol với bromine.' },
    { id: '11_6', num: 6, grade: 11, title: 'Hợp chất carbonyl - Carboxylic acid', desc: 'Aldehyde, ketone, carboxylic acid. Phản ứng tráng bạc, tạo iodoform và phản ứng ester hóa.' }
  ],
  12: [
    { id: '12_1', num: 1, grade: 12, title: 'Ester - Lipid', desc: 'Khái niệm, cấu trúc ester, phản ứng xà phòng hóa, chất béo, acid béo omega-3, omega-6 và xà phòng/chất giặt rửa.' },
    { id: '12_2', num: 2, grade: 12, title: 'Carbohydrate', desc: 'Glucose, fructose, saccharose, maltose, tinh bột và cellulose. Cấu trúc mạch vòng, phản ứng thủy phân và tráng gương.' },
    { id: '12_3', num: 3, grade: 12, title: 'Hợp chất chứa nitrogen', desc: 'Amine, amino acid, peptide và protein. Tính base, điểm đẳng điện, liên kết peptide và phản ứng màu biuret.' },
    { id: '12_4', num: 4, grade: 12, title: 'Polymer', desc: 'Phản ứng trùng hợp, trùng ngưng. Nhựa nhiệt dẻo (PE, PVC), cao su (isoprene, buna), tơ nhân tạo và tơ tổng hợp.' },
    { id: '12_5', num: 5, grade: 12, title: 'Pin điện và điện phân', desc: 'Cặp oxi hóa - khử, pin Galvani, thế điện cực chuẩn E°, bình điện phân, mạ điện và bảo vệ kim loại.' },
    { id: '12_6', num: 6, grade: 12, title: 'Đại cương về kim loại', desc: 'Liên kết kim loại, tính dẻo, dẫn điện, dẫn nhiệt, tính khử kim loại, ăn mòn hóa học và ăn mòn điện hóa.' },
    { id: '12_7', num: 7, grade: 12, title: 'Nguyên tố nhóm IA và nhóm IIA', desc: 'Kim loại kiềm (Na, K), kiềm thổ (Ca, Ba, Mg), thạch cao, nước cứng và các phương pháp làm mềm nước cứng.' },
    { id: '12_8', num: 8, grade: 12, title: 'Sơ lược về dãy kim loại chuyển tiếp thứ nhất và phức chất', desc: 'Cấu hình electron phân lớp 3d, phức chất, phối tử, số phối trí và ứng dụng xúc tác.' }
  ]
};

export const CHAPTER_THEORY_DATA: Record<string, TheoryCard[]> = {
  '12_1': [
    {
      badge: 'Khái niệm & Cấu trúc',
      title: '1. Cấu Tạo & Danh Pháp Ester',
      content: `Khi thay thế nhóm -OH ở nhóm carboxyl của carboxylic acid bằng nhóm -OR' thì thu được ester. Công thức chung no, đơn chức, mạch hở: <span class="chem-code">C<span class="sub">n</span>H<span class="sub">2n</span>O<span class="sub">2</span> (n ≥ 2)</span>.<br>• Tên gọi: <em>Tên gốc hydrocarbon R' + Tên gốc acid (đuôi ate)</em>.<br>• Ví dụ: <span class="chem-code">CH<span class="sub">3</span>COOC<span class="sub">2</span>H<span class="sub">5</span></span> (ethyl acetate), <span class="chem-code">HCOOCH<span class="sub">3</span></span> (methyl formate).`
    },
    {
      badge: 'Tính chất hóa học',
      title: '2. Phản Ứng Thủy Phân & Xà Phòng Hóa',
      content: `<strong>Môi trường acid (thuận nghịch):</strong><br><span class="chem-code">RCOOR' + H<span class="sub">2</span>O ⇌ RCOOH + R'OH</span> (xúc tác H<span class="sub">2</span>SO<span class="sub">4</span> đặc, t°).<br><strong>Môi trường kiềm (một chiều - phản ứng xà phòng hóa):</strong><br><span class="chem-code">RCOOR' + NaOH → RCOONa + R'OH</span> (đun nóng).<br><strong>Ester của phenol:</strong><br><span class="chem-code">RCOOC<span class="sub">6</span>H<span class="sub">5</span> + 2NaOH → RCOONa + C<span class="sub">6</span>H<span class="sub">5</span>ONa + H<span class="sub">2</span>O</span>.`
    },
    {
      badge: 'Chất béo (Lipid)',
      title: '3. Triglyceride & Acid Béo Thiết Yếu',
      content: `Chất béo là triester của glycerol với các acid béo (triglyceride): <span class="chem-code">(RCOO)<span class="sub">3</span>C<span class="sub">3</span>H<span class="sub">5</span></span>.<br>• Acid béo no thường gặp: Palmitic acid (<span class="chem-code">C<span class="sub">15</span>H<span class="sub">31</span>COOH</span>, M=256), Stearic acid (<span class="chem-code">C<span class="sub">17</span>H<span class="sub">35</span>COOH</span>, M=284) → Chất béo rắn (mỡ động vật).<br>• Acid béo không no: Oleic acid (<span class="chem-code">C<span class="sub">17</span>H<span class="sub">33</span>COOH</span>), Linoleic acid (<span class="chem-code">C<span class="sub">17</span>H<span class="sub">31</span>COOH</span>) → Chất béo lỏng (dầu thực vật).`
    },
    {
      badge: 'Ứng dụng thực tiễn',
      title: '4. Ứng Dụng & Xà Phòng Sinh Học',
      content: `• Ester có mùi thơm hoa quả (isoamyl acetate: mùi chuối chín; benzyl acetate: mùi hoa nhài; ethyl butyrate: mùi dứa), dùng làm hương liệu mỹ phẩm và dung môi pha sơn.<br>• Chất béo cung cấp năng lượng quan trọng cho cơ thể (9 kcal/g), là dung môi hòa tan vitamin A, D, E, K. Đun chất béo với NaOH tạo muối carboxylate dùng làm xà phòng.`
    }
  ],
  '12_2': [
    {
      badge: 'Phân loại',
      title: '1. Đại Cương Carbohydrate',
      content: `Carbohydrate là hợp chất hữu cơ tạp chức, thường có công thức chung <span class="chem-code">C<span class="sub">n</span>(H<span class="sub">2</span>O)<span class="sub">m</span></span>.<br>• Monosaccharide: Glucose, Fructose (<span class="chem-code">C<span class="sub">6</span>H<span class="sub">12</span>O<span class="sub">6</span></span>).<br>• Disaccharide: Saccharose, Maltose (<span class="chem-code">C<span class="sub">12</span>H<span class="sub">22</span>O<span class="sub">11</span></span>).<br>• Polysaccharide: Tinh bột, Cellulose (<span class="chem-code">(C<span class="sub">6</span>H<span class="sub">10</span>O<span class="sub">5</span>)<span class="sub">n</span></span>).`
    },
    {
      badge: 'Phản ứng đặc trưng',
      title: '2. Tính Chất Glucose & Fructose',
      content: `Glucose tráng bạc: <span class="chem-code">C<span class="sub">6</span>H<span class="sub">12</span>O<span class="sub">6</span> + 2[Ag(NH<span class="sub">3</span>)<span class="sub">2</span>]OH → C<span class="sub">6</span>H<span class="sub">11</span>O<span class="sub">7</span>NH<span class="sub">4</span> + 2Ag↓ + 3NH<span class="sub">3</span> + H<span class="sub">2</span>O</span>.<br>Khử màu nước bromine (Fructose không làm mất màu nước Br₂ trong môi trường acid). Hòa tan Cu(OH)₂ ở nhiệt độ thường tạo phức màu xanh lam thẩm mỹ.`
    }
  ]
};

export const DEFAULT_EXAM_BANK: Record<string, ChapterExamData> = {
  ...GRADE_10_EXAM_BANK,
  ...GRADE_11_EXAM_BANK,
  ...GRADE_12_EXAM_BANK
};

export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  { z: 1, sym: 'H', name: 'Hydrogen', m: 1.008, cat: 'phi-kim', conf: '1s¹', en: 2.20, desc: 'Nguyên tố nhẹ nhất, chiếm phần lớn khối lượng vật chất nhìn thấy.' },
  { z: 2, sym: 'He', name: 'Helium', m: 4.003, cat: 'khi-hiem', conf: '1s²', en: null, desc: 'Khí trơ, không cháy, dùng bơm khinh khí cầu và làm lạnh siêu dẫn.' },
  { z: 3, sym: 'Li', name: 'Lithium', m: 6.941, cat: 'kim-loai-kiem', conf: '[He] 2s¹', en: 0.98, desc: 'Kim loại nhẹ nhất, ứng dụng quan trọng trong pin Lithium-ion.' },
  { z: 4, sym: 'Be', name: 'Beryllium', m: 9.012, cat: 'kiem-tho', conf: '[He] 2s²', en: 1.57, desc: 'Kim loại kiềm thổ cứng, tạo hợp kim bền nhẹ trong hàng không vũ trụ.' },
  { z: 5, sym: 'B', name: 'Boron', m: 10.81, cat: 'phi-kim', conf: '[He] 2s²2p¹', en: 2.04, desc: 'Á kim, dùng chế tạo thủy tinh borosilicate chịu nhiệt.' },
  { z: 6, sym: 'C', name: 'Carbon', m: 12.011, cat: 'phi-kim', conf: '[He] 2s²2p²', en: 2.55, desc: 'Cơ sở của mọi hợp chất hữu cơ và sự sống trên Trái Đất.' },
  { z: 7, sym: 'N', name: 'Nitrogen', m: 14.007, cat: 'phi-kim', conf: '[He] 2s²2p³', en: 3.04, desc: 'Khí trơ ở nhiệt độ thường do liên kết ba bền vững N≡N, chiếm 78% khí quyển.' },
  { z: 8, sym: 'O', name: 'Oxygen', m: 15.999, cat: 'phi-kim', conf: '[He] 2s²2p⁴', en: 3.44, desc: 'Chất duy trì sự sống và sự cháy, nguyên tố phổ biến nhất vỏ Trái Đất.' },
  { z: 9, sym: 'F', name: 'Fluorine', m: 18.998, cat: 'phi-kim', conf: '[He] 2s²2p⁵', en: 3.98, desc: 'Phi kim có độ âm điện lớn nhất, tính oxi hóa mạnh nhất.' },
  { z: 10, sym: 'Ne', name: 'Neon', m: 20.180, cat: 'khi-hiem', conf: '[He] 2s²2p⁶', en: null, desc: 'Khí hiếm phát ra ánh sáng đỏ cam trong đèn quảng cáo neon.' },
  { z: 11, sym: 'Na', name: 'Sodium', m: 22.990, cat: 'kim-loai-kiem', conf: '[Ne] 3s¹', en: 0.93, desc: 'Kim loại kiềm mềm, phản ứng mãnh liệt với nước, cháy cho ngọn lửa vàng.' },
  { z: 12, sym: 'Mg', name: 'Magnesium', m: 24.305, cat: 'kiem-tho', conf: '[Ne] 3s²', en: 1.31, desc: 'Cháy với ngọn lửa trắng chói lòa, là thành phần diệp lục tố.' },
  { z: 13, sym: 'Al', name: 'Aluminium', m: 26.982, cat: 'chuyen-tiep', conf: '[Ne] 3s²3p¹', en: 1.61, desc: 'Kim loại phổ biến nhất vỏ Trái Đất, có màng Al₂O₃ bảo vệ bền vững.' },
  { z: 14, sym: 'Si', name: 'Silicon', m: 28.085, cat: 'phi-kim', conf: '[Ne] 3s²3p²', en: 1.90, desc: 'Chất bán dẫn then chốt của kỷ nguyên công nghệ máy tính.' },
  { z: 15, sym: 'P', name: 'Phosphorus', m: 30.974, cat: 'phi-kim', conf: '[Ne] 3s²3p³', en: 2.19, desc: 'Có 2 dạng thù hình chính: P trắng độc tự bốc cháy, P đỏ làm diêm.' },
  { z: 16, sym: 'S', name: 'Sulfur', m: 32.066, cat: 'phi-kim', conf: '[Ne] 3s²3p⁴', en: 2.58, desc: 'Chất rắn màu vàng, dùng lưu hóa cao su và sản xuất acid H₂SO₄.' },
  { z: 17, sym: 'Cl', name: 'Chlorine', m: 35.453, cat: 'phi-kim', conf: '[Ne] 3s²3p⁵', en: 3.16, desc: 'Khí vàng lục mùi xốc độc, tính oxi hóa mạnh, dùng khử trùng nước sinh hoạt.' },
  { z: 18, sym: 'Ar', name: 'Argon', m: 39.948, cat: 'khi-hiem', conf: '[Ne] 3s²3p⁶', en: null, desc: 'Khí hiếm phổ biến nhất trong khí quyển (~0.93%), môi trường trơ khi hàn.' },
  { z: 19, sym: 'K', name: 'Potassium', m: 39.098, cat: 'kim-loai-kiem', conf: '[Ar] 4s¹', en: 0.82, desc: 'Kim loại kiềm rất hoạt động, nguyên tố dinh dưỡng khoáng đa lượng cho cây trồng.' },
  { z: 20, sym: 'Ca', name: 'Calcium', m: 40.078, cat: 'kiem-tho', conf: '[Ar] 4s²', en: 1.00, desc: 'Thành phần chính của xương, vỏ sò, đá vôi (CaCO₃) và thạch cao.' },
  { z: 24, sym: 'Cr', name: 'Chromium', m: 51.996, cat: 'chuyen-tiep', conf: '[Ar] 3d⁵4s¹', en: 1.66, desc: 'Kim loại cứng nhất, không gỉ, thành phần quan trọng trong thép inox.' },
  { z: 25, sym: 'Mn', name: 'Manganese', m: 54.938, cat: 'chuyen-tiep', conf: '[Ar] 3d⁵4s²', en: 1.55, desc: 'Thuốc tím KMnO₄ là chất oxi hóa mạnh thông dụng trong chuẩn độ.' },
  { z: 26, sym: 'Fe', name: 'Iron', m: 55.845, cat: 'chuyen-tiep', conf: '[Ar] 3d⁶4s²', en: 1.83, desc: 'Kim loại có ứng dụng nhiều nhất trong công nghiệp, trung tâm hemoglobin.' },
  { z: 27, sym: 'Co', name: 'Cobalt', m: 58.933, cat: 'chuyen-tiep', conf: '[Ar] 3d⁷4s²', en: 1.88, desc: 'Kim loại có từ tính, thành phần trung tâm vitamin B12.' },
  { z: 28, sym: 'Ni', name: 'Nickel', m: 58.693, cat: 'chuyen-tiep', conf: '[Ar] 3d⁸4s²', en: 1.91, desc: 'Chống ăn mòn tốt, xúc tác hydro hóa dầu thực vật thành bơ.' },
  { z: 29, sym: 'Cu', name: 'Copper', m: 63.546, cat: 'chuyen-tiep', conf: '[Ar] 3d¹⁰4s¹', en: 1.90, desc: 'Kim loại màu đỏ cam dẻo, dẫn điện dẫn nhiệt tuyệt vời chỉ sau Ag.' },
  { z: 30, sym: 'Zn', name: 'Zinc', m: 65.38, cat: 'chuyen-tiep', conf: '[Ar] 3d¹⁰4s²', en: 1.65, desc: 'Mạ kẽm bảo vệ sắt thép, hợp kim đồng thau và pin kẽm-carbon.' },
  { z: 35, sym: 'Br', name: 'Bromine', m: 79.904, cat: 'phi-kim', conf: '[Ar] 3d¹⁰4s²4p⁵', en: 2.96, desc: 'Phi kim duy nhất ở thể lỏng màu nâu đỏ dễ bay hơi ở nhiệt độ phòng.' },
  { z: 47, sym: 'Ag', name: 'Silver', m: 107.868, cat: 'chuyen-tiep', conf: '[Kr] 4d¹⁰5s¹', en: 1.93, desc: 'Kim loại dẫn điện và dẫn nhiệt tốt nhất trong tất cả các kim loại.' },
  { z: 53, sym: 'I', name: 'Iodine', m: 126.904, cat: 'phi-kim', conf: '[Kr] 4d¹⁰5s²5p⁵', en: 2.66, desc: 'Tinh thể màu tím đen thăng hoa khi đun nóng, tác dụng hồ tinh bột hóa xanh.' },
  { z: 56, sym: 'Ba', name: 'Barium', m: 137.327, cat: 'kiem-tho', conf: '[Xe] 6s²', en: 0.89, desc: 'BaSO₄ không tan trong nước và acid, dùng cản quang trong chụp X-quang dạ dày.' },
  { z: 79, sym: 'Au', name: 'Gold', m: 196.967, cat: 'chuyen-tiep', conf: '[Xe] 4f¹⁴5d¹⁰6s¹', en: 2.54, desc: 'Kim loại quý có tính dẻo cao nhất, không bị oxi hóa trong không khí.' }
];

export const ELECTROCHEMICAL_DATA: ElectrochemicalRow[] = [
  { pair: 'K⁺ / K', ox: 'K⁺', red: 'K', e0: -2.925, note: 'Khử nước ở nhiệt độ thường, tính khử rất mạnh' },
  { pair: 'Na⁺ / Na', ox: 'Na⁺', red: 'Na', e0: -2.713, note: 'Khử nước giải phóng khí H₂ mãnh liệt' },
  { pair: 'Mg²⁺ / Mg', ox: 'Mg²⁺', red: 'Mg', e0: -2.370, note: 'Khử H₂O chậm ở t° thường, khử mạnh ở t° cao' },
  { pair: 'Al³⁺ / Al', ox: 'Al³⁺', red: 'Al', e0: -1.660, note: 'Kim loại hoạt động mạnh, có màng oxide bảo vệ' },
  { pair: 'Zn²⁺ / Zn', ox: 'Zn²⁺', red: 'Zn', e0: -0.763, note: 'Tác dụng acid HCl, H₂SO₄ loãng giải phóng H₂' },
  { pair: 'Fe²⁺ / Fe', ox: 'Fe²⁺', red: 'Fe', e0: -0.440, note: 'Bị cation đứng sau (Cu²⁺, Ag⁺) oxi hóa' },
  { pair: 'Ni²⁺ / Ni', ox: 'Ni²⁺', red: 'Ni', e0: -0.257, note: 'Tan chậm trong acid loãng' },
  { pair: 'Sn²⁺ / Sn', ox: 'Sn²⁺', red: 'Sn', e0: -0.136, note: 'Đứng ngay trước Hydrogen' },
  { pair: 'Pb²⁺ / Pb', ox: 'Pb²⁺', red: 'Pb', e0: -0.126, note: 'Tạo muối PbSO₄, PbCl₂ ít tan cản trở phản ứng' },
  { pair: '2H⁺ / H₂', ox: '2H⁺', red: 'H₂', e0: 0.000, note: 'MỐC THẾ ĐIỆN CỰC CHUẨN SO SÁNH (E° = 0.00V)' },
  { pair: 'Cu²⁺ / Cu', ox: 'Cu²⁺', red: 'Cu', e0: +0.340, note: 'Không tan trong HCl/H₂SO₄ loãng, tan trong HNO₃' },
  { pair: 'Fe³⁺ / Fe²⁺', ox: 'Fe³⁺', red: 'Fe²⁺', e0: +0.771, note: 'Quy tắc α: Cu + 2Fe³⁺ → Cu²⁺ + 2Fe²⁺' },
  { pair: 'Ag⁺ / Ag', ox: 'Ag⁺', red: 'Ag', e0: +0.799, note: 'Quy tắc α: Fe²⁺ + Ag⁺ → Fe³⁺ + Ag↓' },
  { pair: 'Au³⁺ / Au', ox: 'Au³⁺', red: 'Au', e0: +1.520, note: 'Kim loại kém hoạt động nhất, trơ với acid thông thường' }
];

export const SOLUBILITY_DATA = {
  cations: ['H⁺', 'Na⁺', 'K⁺', 'NH₄⁺', 'Ba²⁺', 'Ca²⁺', 'Mg²⁺', 'Al³⁺', 'Fe²⁺', 'Fe³⁺', 'Cu²⁺', 'Ag⁺', 'Zn²⁺', 'Pb²⁺'],
  anions: ['OH⁻', 'Cl⁻', 'NO₃⁻', 'SO₄²⁻', 'CO₃²⁻', 'SO₃²⁻', 'PO₄³⁻', 'S²⁻'],
  grid: {
    'H⁺': { 'OH⁻':'T', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'B', 'SO₃²⁻':'B', 'PO₄³⁻':'T', 'S²⁻':'T' },
    'Na⁺': { 'OH⁻':'T', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'T', 'SO₃²⁻':'T', 'PO₄³⁻':'T', 'S²⁻':'T' },
    'K⁺': { 'OH⁻':'T', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'T', 'SO₃²⁻':'T', 'PO₄³⁻':'T', 'S²⁻':'T' },
    'NH₄⁺': { 'OH⁻':'T', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'T', 'SO₃²⁻':'T', 'PO₄³⁻':'T', 'S²⁻':'T' },
    'Ba²⁺': { 'OH⁻':'T', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'K (Trắng)', 'CO₃²⁻':'K (Trắng)', 'SO₃²⁻':'K (Trắng)', 'PO₄³⁻':'K (Trắng)', 'S²⁻':'T' },
    'Ca²⁺': { 'OH⁻':'I', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'I', 'CO₃²⁻':'K (Trắng)', 'SO₃²⁻':'K (Trắng)', 'PO₄³⁻':'K (Trắng)', 'S²⁻':'T' },
    'Mg²⁺': { 'OH⁻':'K (Trắng)', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'I', 'SO₃²⁻':'I', 'PO₄³⁻':'K (Trắng)', 'S²⁻':'B' },
    'Al³⁺': { 'OH⁻':'K (Keo trắng)', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'B', 'SO₃²⁻':'B', 'PO₄³⁻':'K (Trắng)', 'S²⁻':'B' },
    'Fe²⁺': { 'OH⁻':'K (Trắng xanh)', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'K (Trắng)', 'SO₃²⁻':'K (Trắng)', 'PO₄³⁻':'K', 'S²⁻':'K (Đen)' },
    'Fe³⁺': { 'OH⁻':'K (Nâu đỏ)', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'B', 'SO₃²⁻':'B', 'PO₄³⁻':'K (Vàng nâu)', 'S²⁻':'B' },
    'Cu²⁺': { 'OH⁻':'K (Xanh lam)', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'B', 'SO₃²⁻':'B', 'PO₄³⁻':'K (Xanh)', 'S²⁻':'K (Đen)' },
    'Ag⁺': { 'OH⁻':'B (Ag₂O đen)', 'Cl⁻':'K (Trắng)', 'NO₃⁻':'T', 'SO₄²⁻':'I', 'CO₃²⁻':'K (Vàng)', 'SO₃²⁻':'K (Trắng)', 'PO₄³⁻':'K (Vàng)', 'S²⁻':'K (Đen)' },
    'Zn²⁺': { 'OH⁻':'K (Keo trắng)', 'Cl⁻':'T', 'NO₃⁻':'T', 'SO₄²⁻':'T', 'CO₃²⁻':'K (Trắng)', 'SO₃²⁻':'K (Trắng)', 'PO₄³⁻':'K (Trắng)', 'S²⁻':'K (Trắng)' },
    'Pb²⁺': { 'OH⁻':'K (Trắng)', 'Cl⁻':'I (Tan t° cao)', 'NO₃⁻':'T', 'SO₄²⁻':'K (Trắng)', 'CO₃²⁻':'K (Trắng)', 'SO₃²⁻':'K (Trắng)', 'PO₄³⁻':'K (Trắng)', 'S²⁻':'K (Đen)' }
  } as Record<string, Record<string, string>>
};
