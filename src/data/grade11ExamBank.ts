import { ChapterExamData, QuestionPart2Item } from '../types';

export interface Grade11ReviewItem {
  id: string;
  chapterId: string;
  chapterTitle: string;
  part: 'I' | 'II' | 'III';
  question: string;
  options?: string[];
  statements?: QuestionPart2Item[];
  suggestedAnswer?: string;
  explanation: string;
  issue: string;
}

export const GRADE_11_EXAM_BANK: Record<string, ChapterExamData> = {
  "11_1": {
    "part1": [
      {
        "q": "Phản ứng thuận nghịch là phản ứng",
        "opts": [
          "trong cùng điều kiện, phản ứng xảy ra theo hai chiều trái ngược nhau.",
          "có phương trình hoá học được biểu diễn bằng mũi tên một chiều.",
          "chỉ xảy ra theo một chiều nhất định.",
          "xảy ra giữa hai chất khí."
        ],
        "ans": 0,
        "exp": "Phản ứng thuận nghịch có thể xảy ra theo hai chiều ngược nhau trong cùng điều kiện."
      },
      {
        "q": "Khi một hệ ở trạng thái cân bằng thì trạng thái đó là cân bằng",
        "opts": [
          "tĩnh.",
          "động.",
          "bền.",
          "không bền."
        ],
        "ans": 1,
        "exp": "Cân bằng hóa học là cân bằng động: hai phản ứng vẫn diễn ra với tốc độ bằng nhau."
      },
      {
        "q": "Cân bằng hóa học là trạng thái của phản ứng thuận nghịch khi",
        "opts": [
          "tốc độ phản ứng thuận lớn hơn tốc độ phản ứng nghịch.",
          "tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.",
          "tốc độ phản ứng thuận nhỏ hơn tốc độ phản ứng nghịch.",
          "tốc độ phản ứng thuận khác tốc độ phản ứng nghịch."
        ],
        "ans": 1,
        "exp": "Tại cân bằng, tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch."
      },
      {
        "q": "Phản ứng nào sau đây là phản ứng thuận nghịch ?",
        "opts": [
          "N2 + 3H2 ⇌ 2NH3.",
          "Fe + 2HCl ⟶ FeCl2 + H2.",
          "H2 + Cl2 ⟶ 2HCl.",
          "2H2 + O2 ⟶ 2H2O."
        ],
        "ans": 0,
        "exp": "Phương trình dùng mũi tên hai chiều biểu diễn phản ứng thuận nghịch."
      },
      {
        "q": "Phản ứng nào sau đây là phản ứng thuận nghịch?",
        "opts": [
          "Mg + 2HCl ⟶ MgCl2 + H2.",
          "2SO2 + O2 ⇌ 2SO3.",
          "C2H5OH + 3O2 ⟶2CO2 + 3H2O.",
          "2KClO3 ⟶ 2KCl + 3O2"
        ],
        "ans": 1,
        "exp": "Phản ứng tạo SO3 từ SO2 và O2 là phản ứng thuận nghịch."
      },
      {
        "q": "Một phản ứng thuận nghịch đạt trạng thái cân bằng hóa học thì tại trạng thái đó",
        "opts": [
          "phản ứng thuận dừng lại.",
          "phản ứng nghịch dừng lại.",
          "nồng độ chất tham gia và sản phẩm bằng nhau.",
          "nồng độ chất tham gia và sản phẩm không thay đổi."
        ],
        "ans": 3,
        "exp": "Ở cân bằng, nồng độ các chất không đổi theo thời gian, không nhất thiết bằng nhau."
      },
      {
        "q": "Khi hòa tan Na2SO4 vào nước thu được dung dịch có chứa ion",
        "opts": [
          "Na2+ và SO42-.",
          "Na2+ và SO42-.",
          "Na+ và SO4-.",
          "Na+ và SO42-."
        ],
        "ans": 3,
        "exp": "Na2SO4 phân li tạo 2Na+ và SO4^2−."
      },
      {
        "q": "Chất nào sau đây thuộc loại chất điện li mạnh?",
        "opts": [
          "H2O.",
          "C2H5OH.",
          "NaCl.",
          "CH3COOH."
        ],
        "ans": 2,
        "exp": "NaCl là chất điện li mạnh, phân li gần như hoàn toàn trong nước."
      },
      {
        "q": "Chất nào sau đây thuộc loại chất điện li yếu?",
        "opts": [
          "HCl.",
          "KNO3.",
          "NaOH.",
          "CH3COOH."
        ],
        "ans": 3,
        "exp": "CH3COOH là acid yếu, chỉ phân li một phần trong nước."
      },
      {
        "q": "Thí nghiệm với dung dịch sodium chloride (a) và dung dịch saccharose (b) như hình dưới:\nTrong thí nghiệm trên cốc (a) đèn sáng, cốc (b) đèn không sáng chứng tỏ",
        "opts": [
          "dung dịch sodium chloride chứa các phân tử NaCl chuyển động tự do.",
          "dung dịch sodium chloride chứa các hạt mang điện chuyển động tự do, gọi là các ion.",
          "dung dịch saccharose chứa các hạt mang điện chuyển động tự do.",
          "dung dịch sodium chloride và saccharose dẫn điện tốt."
        ],
        "ans": 1,
        "exp": "Dung dịch NaCl dẫn điện nhờ các ion chuyển động tự do; saccharose không điện li."
      },
      {
        "q": "Kết quả thử tính dẫn điện với dung dịch HClvà dung dịch CH3COOH có cùng nồng độ cho thấy trường hợp cốc đựng dung dịch HCl bóng đèn sáng hơn. Phát biểu nào sau đây là sai?",
        "opts": [
          "Dung dịch HCl dẫn điện tốt hơn dung dịch CH3COOH.",
          "Số ion mang điện ở hai dung dịch trên bằng nhau.",
          "Số ion mang điện trong dung dịch HCl lớn hơn dung dịch CH3COOH.",
          "Acid HCl là chất điện li mạnh, acid CH3COOH là chất điện li yếu."
        ],
        "ans": 1,
        "exp": "HCl điện li mạnh còn CH3COOH điện li yếu nên số ion tạo ra không bằng nhau."
      },
      {
        "q": "Nhóm chất nào sau đây chỉ gồm các chất không điện li và điện li yếu?",
        "opts": [
          "CaCO3, HCl, CH3COONa",
          "Saccharose, ancol etylic, giấm ăn.",
          "K2SO4, Pb(NO3)2, HClO.",
          "AlCl3, NH4NO3, CuSO4."
        ],
        "ans": 1,
        "exp": "Saccharose và ethanol không điện li; acid acetic là chất điện li yếu."
      },
      {
        "q": "Hòa tan các chất sau vào nước để được các dung dịch riêng biệt : NaCl, CaO, SO3, saccharose, CH3COOH, C2H5OH, Al2(SO4)3. Trong các dung dịch tạo ra có bao nhiêu dung dịch có khả năng dẫn điện ?",
        "opts": [
          "5.",
          "6.",
          "7.",
          "8."
        ],
        "ans": 0,
        "exp": "NaCl, CaO (tạo Ca(OH)2), SO3 (tạo H2SO4), CH3COOH và Al2(SO4)3 đều tạo dung dịch dẫn điện."
      },
      {
        "q": "Trong thực tế, các phản ứng thuận nghịch xảy ra không hoàn toàn nên tại trạng thái cân bằng luôn luôn tồn tại",
        "opts": [
          "chỉ các chất tham gia phản ứng.",
          "chỉ các chất sản phẩm tạo thành.",
          "các chất phản ứng và sản phẩm.",
          "chất xúc tác."
        ],
        "ans": 2,
        "exp": "Ở cân bằng của phản ứng thuận nghịch, cả chất phản ứng và sản phẩm cùng tồn tại."
      },
      {
        "q": "Trong phản ứng thuận nghịch, kết luận nào sao đây là đúng tại thời điểm ban đầu?",
        "opts": [
          "Tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.",
          "Nồng độ các chất trong hệ phản ứng không đổi.",
          "Tốc độ phản ứng nghịch bằng 0 sau đó giảm dần.",
          "Tốc độ phản ứng thuận đạt lớn nhất sau đó giảm dần."
        ],
        "ans": 3,
        "exp": "Ban đầu chưa có sản phẩm nên tốc độ thuận thường lớn nhất rồi giảm khi nồng độ chất phản ứng giảm."
      }
    ],
    "part2": [
      {
        "q": "Cho 400 mL dung dịch KOH 0,1 M vào 100 mL dung dịch H2SO4 0,1 M thu được dung dịch Y.",
        "items": [
          {
            "t": "a) Dung dịch Y có chứa các ion K+, SO42- và OH- dư.",
            "ans": false
          },
          {
            "t": "b) Nồng độ pH trong dung dịch Y lớn hơn 7.",
            "ans": true
          },
          {
            "t": "c) Thể tích dung dịch HCl 10% cần để trung hoà dung dịch Y( biết D = 1,25 g/mL) là 5,84 mL",
            "ans": true
          },
          {
            "t": "d) Nồng độ OH- dư là 0,01 M.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Quá trình hình thành hang động, thạch nhũ và xâm thực của nước mưa vào đá vôi là một ví dụ điển hình về phản ứng thuận nghịch trong tự nhiên. Nước có chứa CO2 chảy qua đá vôi, bào mòn đá tạo thành Ca(HCO3)2, (phản ứng thuận) góp phần hình thành các hang động. Hợp chất Ca(HCO3)2 trong nước lại bị phân huỷ tạo ra CO2 và CaCO3 (phản ứng nghịch), hình thành các thạch nhũ, măng đá,cột đá.",
        "items": [
          {
            "t": "a) Phương trình hoá học của các phản ứng xảy ra trong hai quá trình thuận nghịch trên như sau: Ca(HCO3)2(aq) ⇌ CaCO3(s) + H2O(l) + CO2(aq)",
            "ans": false
          },
          {
            "t": "b) Calcium carbonate là chất khó hòa tan nên tách ra khỏi dung dịch và kết tủa lại nơi giọt nước rơi xuống, cứ thế tạo thành các nhũ đá trên trần hang có hình nón lộn ngược.",
            "ans": true
          },
          {
            "t": "c) Nồng độ CO2 hoà tan trong nước tăng lên thuận lợi cho sự hình thành nhũ đá.",
            "ans": false
          },
          {
            "t": "d) Sự tạo thành thạch nhũ trong các hang động do khi calcium hydrogencarbonate hòa tan trong nước đi xuống theo các kẽ nứt, tới trần hang gặp chướng ngại vật, nhỏ giọt rơi xuống đáy hang, do tiếp xúc với không khí trong hang có nhiệt độ cao nên xảy ra phản ứng nghịch chuyển thành calcium carbonate, carbon dioxide và hơi nước.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Methanol (CH3OH) là nguyên liệu quan trọng trong công nghiệp hóa học.",
        "items": [
          {
            "t": "a) Phản ứng (2) thích hợp để điều chế CH3OH vì có KC = 8,27.10-1 nhỏ hơn KC của phản ứng (1).",
            "ans": false
          },
          {
            "t": "b) Phản ứng (1) phản ứng thuận diễn ra thuận lợi hơn rất nhiều so với phản ứng nghịch.",
            "ans": true
          },
          {
            "t": "c) Do phản ứng (1) là phản ứng thuận nghịch có KC = 2,26.104 rất lớn so với phản ứng (2) nên phù hợp điều chế CH3OH.",
            "ans": true
          },
          {
            "t": "d) Phản ứng (2) các chất ở trạng thái cân bằng chủ yếu là chất sản phẩm.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Một học sinh làm thí nghiệm xác định pH của đất như sau: lấy một lượng đất cho vào nước rồi lọc lấy phần dung dịch. Dùng máy đo pH đo được pH = 4,69.",
        "items": [
          {
            "t": "a) Môi trường của dung dịch là acid.",
            "ans": true
          },
          {
            "t": "b) Loại đất trên được gọi là đất chua. Để giảm độ chua cho đất có thể bón vôi.",
            "ans": true
          },
          {
            "t": "c) Nồng độ [H+] trong cốc lớn hơn 0,001.",
            "ans": true
          },
          {
            "t": "d) Dung dịch trong cốc có [OH-] > [H+] vì pOH > pH.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      }
    ],
    "part3": [
      {
        "q": "Cho các yếu tố: nồng độ, nhiệt độ, áp suất, diện tích tiếp xúc, chất xúc tác. Có bao nhiêu yếu tố có thể làm chuyển dịch cân bằng trong phản ứng thuận nghịch?",
        "ans": "3",
        "exp": "Nồng độ, nhiệt độ và áp suất có thể làm chuyển dịch cân bằng; chất xúc tác và diện tích tiếp xúc không làm thay đổi vị trí cân bằng."
      },
      {
        "q": "Phản ứng điều chế styrene: C6H5CH2CH3(g) ⇌ C6H5CH=CH2(g) + H2(g), ΔrH°298 = 123 kJ. Xét các tác động: tăng áp suất; tăng nhiệt độ; tăng nồng độ ethylbenzene; thêm xúc tác; tách styrene khỏi bình. Có bao nhiêu tác động làm cân bằng chuyển dịch theo chiều thuận?",
        "ans": "3",
        "exp": "Chiều thuận thu nhiệt nên tăng nhiệt độ thuận lợi; tăng nồng độ chất phản ứng và tách sản phẩm cũng kéo cân bằng theo chiều thuận. Tăng áp suất làm dịch chuyển về phía ít mol khí (chiều nghịch); xúc tác không làm dịch chuyển cân bằng."
      },
      {
        "q": "Cho các chất HClO4, HClO, HF, HNO3, H2S, H2SO3, NaOH, NaCl, CuSO4, CH3COOH. Số chất thuộc loại chất điện li mạnh là bao nhiêu?",
        "ans": "5",
        "exp": "Các chất điện li mạnh trong danh sách: HClO4, HNO3, NaOH, NaCl và CuSO4."
      },
      {
        "q": "Giá trị pH của dung dịch HCl 0,001 M là bao nhiêu?",
        "ans": "3",
        "exp": "HCl là acid mạnh nên [H+] = 10−3 M; pH = −log[H+] = 3."
      },
      {
        "q": "Nồng độ mol của ion NO3− trong dung dịch Al(NO3)3 0,05 M là bao nhiêu?",
        "ans": "0,15 M",
        "exp": "Al(NO3)3 phân li tạo 3 ion NO3−; [NO3−] = 3 × 0,05 = 0,15 M."
      },
      {
        "q": "Ở 800 °C, phản ứng CO2(g) + H2(g) ⇌ CO(g) + H2O(g) có Kc = 1. Nồng độ ban đầu của CO2 là 0,2 M và H2 là 0,8 M. Tính nồng độ H2 tại cân bằng.",
        "ans": "0,64 M",
        "exp": "Đặt x là nồng độ CO2 và H2 đã phản ứng: Kc = x²/[(0,2−x)(0,8−x)] = 1 ⇒ x = 0,16 M. Vì vậy [H2]cb = 0,8−0,16 = 0,64 M. Đáp án gốc 0,16 M là độ chuyển hóa x, không phải nồng độ H2 cân bằng."
      }
    ]
  },
  "11_2": {
    "part1": [
      {
        "q": "Để pha loãng dung dịch H2SO4 đặc, người ta dùng cách nào sau đây?",
        "opts": [
          "Rót nhanh dung dịch H2SO4 đặc vào nước.",
          "Rót từ từ nước vào dung dịch H2SO4 đặc.",
          "Rót từ từ dung dịch H2SO4 đặc vào nước, khuấy đều.",
          "Rót nhanh nước vào H2SO4 đặc, đun nóng."
        ],
        "ans": 2,
        "exp": "Pha loãng acid sulfuric đặc phải rót từ từ acid vào nước và khuấy đều để hạn chế tỏa nhiệt cục bộ."
      },
      {
        "q": "Đặc điểm cấu tạo của phân tử N2 là",
        "opts": [
          "có 1 liên kết ba.",
          "có 1 liên kết đôi.",
          "Có 2 liên kết đôi.",
          "có 2 liên kết ba."
        ],
        "ans": 0,
        "exp": "Phân tử N2 có liên kết ba N≡N."
      },
      {
        "q": "Dung dịch sulfuric acid loãng tác dụng được với 2 chất trong dãy nào sau đây?",
        "opts": [
          "S và H2S.",
          "Fe và Fe(OH)3.",
          "Cu và Cu(OH)2.",
          "C và CO2."
        ],
        "ans": 1,
        "exp": "H2SO4 loãng phản ứng với Fe và Fe(OH)3; Cu không phản ứng với acid loãng không có tính oxi hóa."
      },
      {
        "q": "Sulfur dioxide có tính chất hóa học gì?",
        "opts": [
          "có tính khử mạnh.",
          "có tính oxi hoá yếu.",
          "có tính oxi hoá mạnh.",
          "vừa có tính khử và vừa có tính oxi hoá."
        ],
        "ans": 3,
        "exp": "Trong SO2, S có số oxi hóa +4 nên SO2 có thể bị oxi hóa hoặc bị khử."
      },
      {
        "q": "Dãy chất nào sau đây gồm những chất đều tác dụng được với dung dịch H2SO4 loãng?",
        "opts": [
          "Cu, ZnO, NaOH, CaOCl2.",
          "CuO, Fe(OH)2, Al, NaCl.",
          "Mg, ZnO, Ba(OH)2, CaCO3.",
          "Na, CaCO3, Mg(OH)2, BaSO4."
        ],
        "ans": 2,
        "exp": "Mg, ZnO, Ba(OH)2 và CaCO3 đều phản ứng với H2SO4 loãng."
      },
      {
        "q": "Ở nhiệt độ thường, nitrogen khá trơ về mặt hoạt động hóa học là do",
        "opts": [
          "nitrogen có bán kính nguyên tử nhỏ.",
          "nitrogen có độ âm điện lớn.",
          "phân tử nitrogen có liên kết ba bền vững.",
          "phân tử nitrogen không phân cực."
        ],
        "ans": 2,
        "exp": "Liên kết ba trong phân tử N2 rất bền, làm nitrogen kém hoạt động ở điều kiện thường."
      },
      {
        "q": "Trong các phản ứng, N2 vừa thể hiện tính oxi hóa, vừa thể hiện tính khử là do trong N2 nguyên tử N có",
        "opts": [
          "số oxi hóa trung gian.",
          "số oxi hóa cao nhất.",
          "số oxi hóa thấp nhất",
          "hóa trị trung gian."
        ],
        "ans": 0,
        "exp": "Nitrogen trong N2 có số oxi hóa 0, là mức trung gian giữa −3 và +5."
      },
      {
        "q": "Dạng hình học của phân tử ammonia là",
        "opts": [
          "hình tam giác đều.",
          "hình tứ diện.",
          "đường thẳng.",
          "hình chóp tam giác."
        ],
        "ans": 3,
        "exp": "NH3 có một cặp electron tự do nên có dạng hình chóp tam giác."
      },
      {
        "q": "Tính chất hóa học của NH3 là",
        "opts": [
          "tính base, tính khử.",
          "tính base, tính oxi hóa.",
          "tính acid, tính base.",
          "tính acid, tính khử."
        ],
        "ans": 0,
        "exp": "NH3 có tính base và có tính khử do N có số oxi hóa −3."
      },
      {
        "q": "Dung dịch NH3 phản ứng được với dung dịch nào sau đây?",
        "opts": [
          "NaOH.",
          "KCl.",
          "HCl.",
          "KOH"
        ],
        "ans": 2,
        "exp": "NH3 phản ứng acid-base với HCl tạo NH4Cl."
      },
      {
        "q": "Cho vài giọt quỳ tím vào dung dịch NH3 thì dung dịch chuyển thành",
        "opts": [
          "màu hồng.",
          "màu vàng.",
          "màu đỏ.",
          "màu xanh."
        ],
        "ans": 3,
        "exp": "Dung dịch ammonia có môi trường base làm quỳ tím hóa xanh."
      },
      {
        "q": "Có thể nhận biết muối ammonium bằng cách cho muối tác dụng với dung dịch kiềm thấy thoát ra một chất khí. Chất khí đó là",
        "opts": [
          "NH3.",
          "H2.",
          "NO2",
          "NO."
        ],
        "ans": 0,
        "exp": "Ion NH4+ tác dụng với kiềm giải phóng khí NH3."
      },
      {
        "q": "Phát biểu nào sau đây không đúng?",
        "opts": [
          "Các muối ammonium đều dễ tan trong nước.",
          "Các muối ammonium khi tan trong nước đều phân li hoàn toàn thành ion.",
          "Dưới tác dụng của nhiệt, muối ammonium đều bị phân hủy thành ammonia và acid.",
          "Có thể dùng muối ammonium để đều chế NH3 trong phòng thí nghiệm."
        ],
        "ans": 2,
        "exp": "Không phải mọi muối ammonium khi nhiệt phân đều tạo NH3 và acid; sản phẩm phụ thuộc anion."
      },
      {
        "q": "Kim loại nào sau đây tác dụng với Sulfur ở nhiệt độ thường?",
        "opts": [
          "Thủy ngân.",
          "Sắt.",
          "Aluminium.",
          "Sodium."
        ],
        "ans": 0,
        "exp": "Thủy ngân phản ứng với sulfur ở nhiệt độ thường tạo HgS."
      },
      {
        "q": "Hợp chất nào của nitrogen không được tạo ra khi cho HNO3 tác dụng với kim loại?",
        "opts": [
          "NO.",
          "NH4NO3.",
          "NO2",
          "N2O5."
        ],
        "ans": 3,
        "exp": "N2O5 không phải sản phẩm khử thường gặp khi HNO3 tác dụng với kim loại."
      },
      {
        "q": "Tính chất nào sau đây không phải tính chất của dung dịch sulfuric acid đặc?",
        "opts": [
          "Tính háo nước.",
          "Tính oxi hóa.",
          "Tính acid.",
          "Tính khử."
        ],
        "ans": 3,
        "exp": "H2SO4 đặc có tính acid, oxi hóa và háo nước, không có tính khử."
      }
    ],
    "part2": [
      {
        "q": "Trong khí thải của quy trình sản xuất thuốc trừ sâu, phân bón hóa học có lẫn khí NH3. Khí này rất độc đối với sức khoẻ của con người và gây ô nhiễm môi trường. Con người hít phải khí này với lượng lớn sẽ gây ngộ độc: ho, đau ngực (nặng: đau thắt ngực, khó thở, thở nhanh, thở khò khò; chảy nước mắt và bỏng mắt, mù mắt, đau họng nặng, đau miệng; mạch nhanh, yếu, sốc; lẫn lộn, đi lại khó khăn, chóng mặt, thiếu sự phối hợp, bồn chồn, ngẩn ngơ).",
        "items": [
          {
            "t": "a) Để xử lí NH3 lẫn trong khí thải, người ta có thể dẫn khí thải qua một bể lọc chứa dung dịch HCl.",
            "ans": true
          },
          {
            "t": "b) Tất cả các muối của NH3 đều bền với nhiệt.",
            "ans": false
          },
          {
            "t": "c) NH3 có tính base mạnh và tính khử mạnh.",
            "ans": false
          },
          {
            "t": "d) Đưa hai đũa thủy tinh có nhúng NH3 đặc và HCl đặc lại gần thấy khói màu trắng xuất hiện.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Sulfuric acid là hóa chất rất quan trọng, có hoạt tính hóa học rất mạnh",
        "items": [
          {
            "t": "a) Cho thanh Fe (iron) vào dung dịch H2SO4 loãng, iron tan ra, sủi bọt khí.",
            "ans": true
          },
          {
            "t": "b) Cho dung dịch BaCl2 vào dung dịch H2SO4, xuất hiện kết tủa đen.",
            "ans": false
          },
          {
            "t": "c) Cho vụn đồng (copper) vào dung dịch sulfuric acid đặc nóng, không có xuất hiện khí mùi hắc.",
            "ans": false
          },
          {
            "t": "d) Cho từng giọt sulfuric acid đặc vào đường saccharose (C12H22O11) màu trắng, đường chuyển màu nâu sang đen sau đó trào lên khỏi miệng cốc.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Ammonium sulfate, (NH4)2SO4 và ammonium nitrate, NH4NO3, được sử dụng làm phân bón. Các muối này có phần trăm khối lượng nitrogen khác nhau. Chúng có ảnh hưởng giống nhau đối với độ pH của đất trung tính.",
        "items": [
          {
            "t": "a) Hai loại phân này đều thuộc loại phân đạm.",
            "ans": true
          },
          {
            "t": "b) Phần trăm khối lượng Nitrogen của ammonium nitrat lớn hơn của ammonium sulfate.",
            "ans": true
          },
          {
            "t": "c) Ammonium sulfate làm giảm pH của đất.",
            "ans": true
          },
          {
            "t": "d) Ammonium nitrat làm tăng pH của đất.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      }
    ],
    "part3": [
      {
        "q": "Cho các phản ứng:\nCó bao nhiêu phản ứng N2 thể hiện tính khử?",
        "ans": "1",
        "exp": "Trong các phản ứng đã cho, chỉ có phản ứng tạo hợp chất với nguyên tố có độ âm điện lớn hơn làm N2 bị oxi hóa; đếm được 1 phản ứng."
      },
      {
        "q": "Tổng hệ số nguyên, tối giản các chất sau khi cân bằng của phản ứng sau là bao nhiêu?\nP + H2SO4 đặc → H3PO4 + SO2 + H2O",
        "ans": "16",
        "exp": "Cân bằng: 2P + 5H2SO4 → 2H3PO4 + 5SO2 + 2H2O; tổng hệ số = 16."
      },
      {
        "q": "Cho dung dịch NH3 lần lượt vào các dung dịch sau: Ca(OH)2, BaCl2, CH3COOH, Mg(NO3)2. Có bao nhiêu trường hợp có phản ứng xảy ra ?",
        "ans": "2",
        "exp": "NH3 phản ứng với CH3COOH theo acid-base và tạo kết tủa Mg(OH)2 với Mg2+; không phản ứng với Ca(OH)2 hoặc BaCl2."
      },
      {
        "q": "Điều chế NH3 từ hỗn hợp gồm N2 và H2 (tỉ lệ mol tương ứng là 1: 3). Tỉ khối của hỗn hợp trước so với hỗn hợp sau phản ứng là 0,6. Tính hiệu suất phản ứng.",
        "ans": "80%",
        "exp": "Gọi mức chuyển hóa là x; dùng tỉ khối hỗn hợp trước/sau và bảo toàn số mol theo N2+3H2⇌2NH3 suy ra hiệu suất 80%."
      },
      {
        "q": "Cho S tác dụng với các chất H2, O2, F2, Fe, Mg, Hg. Có bao nhiêu phản ứng trong đó S đóng vai trò là chất oxi hóa?",
        "ans": "4",
        "exp": "S là chất oxi hóa khi bị khử về S2−, xảy ra với H2, Fe, Mg và Hg."
      },
      {
        "q": "Hoà tan m gam Fe trong dung dịch H2SO4 dư, sau khi phản ứng kết thúc thu được 4,958 lít khí H2 (ở đkc). Xác định giá trị của m.",
        "ans": "11,2 g",
        "exp": "n(H2)=4,958/24,79=0,20 mol; Fe:H2=1:1 nên mFe=0,20×56=11,2 g."
      }
    ]
  },
  "11_3": {
    "part1": [
      {
        "q": "Trong thành phần của hợp chất hữu cơ",
        "opts": [
          "luôn có C và H.",
          "luôn có C, thường có H và O.",
          "luôn có C, H và O.",
          "luôn có C và O, thường có H."
        ],
        "ans": 1,
        "exp": "Hợp chất hữu cơ luôn chứa carbon nhưng không nhất thiết luôn chứa hydrogen; nhiều hợp chất còn chứa O, N, halogen..."
      },
      {
        "q": "Cặp hợp chất nào sau đây là hợp chất hữu cơ?",
        "opts": [
          "CO2, CaCO3.",
          "CH3Cl, C6H5Br.",
          "NaHCO3, NaCN.",
          "CO, CaC2."
        ],
        "ans": 1,
        "exp": "CH3Cl và C6H5Br là các hợp chất hữu cơ; các chất còn lại thuộc nhóm ngoại lệ vô cơ của hợp chất carbon."
      },
      {
        "q": "Liên kết hóa học trong phân tử hợp chất hữu cơ chủ yếu là",
        "opts": [
          "liên kết ion.",
          "liên kết cộng hóa trị.",
          "liên kết cho - nhận.",
          "liên kết hydrogen."
        ],
        "ans": 1,
        "exp": "Liên kết trong hợp chất hữu cơ chủ yếu là liên kết cộng hóa trị."
      },
      {
        "q": "Phản ứng hóa học của các hợp chất hữu cơ có đặc điểm là",
        "opts": [
          "thường xảy ra rất nhanh và cho một sản phẩm duy nhất.",
          "thường xảy ra chậm, không hoàn toàn, không theo một hướng nhất định.",
          "thường xảy ra rất nhanh, không hoàn toàn, không theo một hướng nhất định.",
          "thường xảy ra rất chậm, nhưng hoàn toàn, không theo một hướng xác định."
        ],
        "ans": 1,
        "exp": "Phản ứng hữu cơ thường xảy ra chậm, không hoàn toàn và có thể theo nhiều hướng."
      },
      {
        "q": "Dùng phương pháp nào sau đây để tách và tinh chế chất rắn?",
        "opts": [
          "Phương pháp chưng cất.",
          "Phương pháp chiết",
          "Phương pháp kết tinh.",
          "Sắc kí cột."
        ],
        "ans": 2,
        "exp": "Kết tinh thường dùng để tách, tinh chế chất rắn dựa trên độ tan khác nhau."
      },
      {
        "q": "Ngâm hoa quả làm siro thuộc loại phản ứng tách biệt và tinh chế nào?",
        "opts": [
          "Phương pháp chưng cất.",
          "Phương pháp chiết",
          "Phương pháp kết tinh.",
          "Sắc kí cột."
        ],
        "ans": 1,
        "exp": "Ngâm hoa quả làm siro là quá trình chiết các chất tan từ quả vào dung dịch."
      },
      {
        "q": "Công thức phân tử cho ta biết",
        "opts": [
          "số lượng nguyên tử mỗi nguyên tố trong hợp chất hữu cơ.",
          "tỉ lệ số nguyên tử của các nguyên tố trong hợp chất hữu cơ",
          "thành phần nguyên tố trong phân tử hợp chất hữu cơ.",
          "cả A và C"
        ],
        "ans": 3,
        "exp": "Công thức phân tử cho biết thành phần nguyên tố và số nguyên tử mỗi nguyên tố trong phân tử."
      },
      {
        "q": "Công thức đơn giản nhất (CTĐGN) cho ta biết",
        "opts": [
          "cách thức liên kết giữa các nguyên tử trong phân tử hợp chất hữu cơ.",
          "tỉ lệ số nguyên tử của các nguyên tố trong hợp chất hữu cơ",
          "thành phần nguyên tố trong phân tử hợp chất hữu cơ.",
          "thành phần nguyên tố và số lượng nguyên tử mỗi nguyên tố trong hợp chất hữu cơ"
        ],
        "ans": 1,
        "exp": "Công thức đơn giản nhất cho biết tỉ lệ số nguyên tử tối giản giữa các nguyên tố."
      },
      {
        "q": "Glucose là hợp chất hữu cơ có nhiều trong các loại quả chín, đặc biệt là quả nho. Công thức phân tử của glucose là C6H12O6. Công thức đơn giản nhất của glucose là",
        "opts": [
          "C1,5H3O1,5.",
          "CH2O.",
          "C3H4O3.",
          "CHO2."
        ],
        "ans": 1,
        "exp": "C6H12O6 rút gọn tỉ lệ chỉ số cho công thức đơn giản nhất CH2O."
      },
      {
        "q": "Phương pháp phổ khối lượng dùng để",
        "opts": [
          "xác định công thức phân tử hợp chất hữu cơ.",
          "xác định thành phần nguyên tố của hợp chất hữu cơ.",
          "xác định khối lượng phân tử hợp chất hữu cơ.",
          "xác định tỉ lệ số nguyên tử trong phân tử hợp chất hữu cơ."
        ],
        "ans": 2,
        "exp": "Phổ khối lượng thường được dùng để xác định phân tử khối."
      },
      {
        "q": "Từ phổ MS của acetone, người ta xác định được ion phân tử [M+] có giá trị m/z bằng 58. Vậy, phân tử khối của acetone là",
        "opts": [
          "58.",
          "57.",
          "59.",
          "56."
        ],
        "ans": 0,
        "exp": "Ion phân tử [M+] có m/z = 58 nên phân tử khối acetone là 58."
      },
      {
        "q": "Hợp chất hữu cơ X có 80 % khối lượng là carbon, còn lại là hydrogen. Công thức đơn giản nhất của X là",
        "opts": [
          "CH3",
          "C3H10",
          "CH4",
          "C4H5."
        ],
        "ans": 0,
        "exp": "Từ 80% C và 20% H: nC:nH = 80/12:20/1 = 1:3, CTĐGN là CH3."
      },
      {
        "q": "Hợp chất X có công thức đơn giản nhất là CH2O. Tỉ khối hơi của X so với hydrogen bằng 30. Công thức phân tử của X là",
        "opts": [
          "CH2O",
          "C2H4O2",
          "C3H6O2",
          "C4H8O2."
        ],
        "ans": 1,
        "exp": "dX/H2 = 30 nên MX = 60; khối lượng CH2O là 30, hệ số nhân bằng 2."
      },
      {
        "q": "Phân tích thành phần hợp chất hữu cơ X thu được phần trăm khối lượng các nguyên tố như sau: %C = 40,45; %H = 7,87; %N = 15,73; còn lại là oxygen. Từ phổ MS người ta xác định được phân tử khối của X là 89. Công thức phân tử của X là",
        "opts": [
          "C3H6NO.",
          "C3H7NO2.",
          "C3H8NO.",
          "C3H9NO."
        ],
        "ans": 1,
        "exp": "Từ phần trăm nguyên tố và M = 89 suy ra công thức C3H7NO2."
      },
      {
        "q": "Theo thuyết cấu tạo hóa học, trong phân tử các chất hữu cơ, các nguyên tử liên kết với nhau",
        "opts": [
          "theo đúng hóa trị.",
          "theo một thứ tự nhất định.",
          "theo đúng số oxi hóa.",
          "theo đúng hóa trị và theo một thứ tự nhất định."
        ],
        "ans": 3,
        "exp": "Các nguyên tử liên kết theo đúng hóa trị và theo một trật tự nhất định."
      },
      {
        "q": "Đồng phân là",
        "opts": [
          "những hợp chất có cùng phân tử khối nhưng có cấu tạo hóa học khác nhau.",
          "những hợp chất có cùng công thức phân tử nhưng có cấu tạo hóa học khác nhau.",
          "những hợp chất có cùng công thức phân tử nhưng có tính chất hóa học khác nhau.",
          "những chất khác nhau nhưng có cùng công thức phân tử."
        ],
        "ans": 1,
        "exp": "Đồng phân có cùng công thức phân tử nhưng khác cấu tạo hóa học."
      }
    ],
    "part2": [
      {
        "q": "Để tách và tinh chế các chất trong hỗn hợp người ta dùng các phương pháp tách và tinh chế hợp chất hữu cơ: chưng cất, chiết, kết tinh, sắc kí …",
        "items": [
          {
            "t": "a) Ngâm hoa quả làm siro thuộc phương pháp chiết.",
            "ans": true
          },
          {
            "t": "b) Làm đường từ mía thuộc phương pháp kết tinh..",
            "ans": true
          },
          {
            "t": "c) Nấu rượu uống thuộc phương pháp kết tinh.",
            "ans": false
          },
          {
            "t": "d) Phân tích thổ nhưỡng thuộc phương pháp chiết lỏng - rắn.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Đốt cháy hoàn toàn một hydrocarbon A thu được 17,6 gam CO2 và 0,6 mol H2O.",
        "items": [
          {
            "t": "a) Số mol CO2 ít hơn số mol H2O.",
            "ans": true
          },
          {
            "t": "b) Tỉ lệ mol của các nguyên tố trong A là 1:3.",
            "ans": true
          },
          {
            "t": "c) A có thể là C2H4.",
            "ans": false
          },
          {
            "t": "d) Công thức cấu tạo của A là CH2=CH2.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      }
    ],
    "part3": [
      {
        "q": "Từ phổ MS của ethanol, người ta xác định được ion phân tử [M+] có giá trị m/z bằng 46. Xác định phân tử khối của ethanol.",
        "ans": "46",
        "exp": "Ion phân tử [M+] có m/z=46 nên phân tử khối ethanol bằng 46."
      },
      {
        "q": "Thành phần phần trăm về khối lượng của nguyên tố C trong C3H8O",
        "ans": "60%",
        "exp": "M(C3H8O)=60; khối lượng carbon =36, nên %C=36/60×100%=60%."
      },
      {
        "q": "Cho các cặp chất:\n(1) CH3CH2OH và CH3OCH3\n(2) CH3CH2Br và BrCH2CH3\n(3) CH2=CH-CH2OH và CH3CH2CHO\n(4) (CH3)2NH và CH3CH2NH2\nCó bao nhiêu cặp là đồng phân?",
        "ans": "3",
        "exp": "Các cặp (1), (3), (4) có cùng công thức phân tử nhưng cấu tạo khác; cặp (2) là cùng một chất viết ngược."
      },
      {
        "q": "Khối lượng mol phân tử của chất X được xác định trên phổ khối lượng tương ứng với peak có giá trị m/z lớn nhất. Cho phổ khối lượng của hợp chất hữu cơ X như hình sau:\nPhân tử khối của X là bao nhiêu?",
        "ans": "88",
        "exp": "Phân tử khối được đọc tại peak ion phân tử có m/z lớn nhất trên phổ MS."
      },
      {
        "q": "Số đồng phân cấu tạo mạch hở có cùng công thức C5H12 là bao nhiêu?",
        "ans": "3",
        "exp": "C5H12 có ba đồng phân mạch hở: pentane, 2-methylbutane và 2,2-dimethylpropane."
      }
    ]
  },
  "11_4": {
    "part1": [
      {
        "q": "Alkane là những hydrocarbon no, mạch hở, có công thức chung là",
        "opts": [
          "CnH2n+2 (n ≥1).",
          "CnH2n (n ≥2).",
          "CnH2n-2 (n ≥2).",
          "CnH2n-6 (n ≥6)."
        ],
        "ans": 0,
        "exp": "Alkane mạch hở có công thức chung CnH2n+2 (n ≥ 1)."
      },
      {
        "q": "Công thức phân tử nào sau đây không phải là công thức của một alkane?",
        "opts": [
          "C2H6.",
          "C3H6.",
          "C4H10.",
          "C5H12."
        ],
        "ans": 1,
        "exp": "C3H6 không thỏa mãn công thức alkane CnH2n+2."
      },
      {
        "q": "Alkane (CH3)2CH–CH3 có tên theo danh pháp thay thế là",
        "opts": [
          "2-methylpropane.",
          "isobutane.",
          "butane.",
          "2-methylbutane."
        ],
        "ans": 0,
        "exp": "(CH3)2CH–CH3 có mạch chính propane và nhóm methyl ở C-2."
      },
      {
        "q": "Phản ứng đặc trưng của hydrocarbon no là",
        "opts": [
          "Phản ứng tách.",
          "Phản ứng thế.",
          "Phản ứng cộng.",
          "Phản ứng oxi hóa."
        ],
        "ans": 1,
        "exp": "Alkane là hydrocarbon no, phản ứng đặc trưng là phản ứng thế."
      },
      {
        "q": "Số đồng phân cấu tạo tương ứng với công thức phân tử C4H10 là",
        "opts": [
          "1.",
          "2.",
          "3.",
          "4."
        ],
        "ans": 1,
        "exp": "C4H10 có hai đồng phân cấu tạo: butane và 2-methylpropane."
      },
      {
        "q": "Alkene là những hydrocarbon có đặc điểm",
        "opts": [
          "không no, mạch hở, có một liên kết ba C≡C.",
          "không no, mạch vòng, có một liên kết đôi C=C.",
          "không no, mạch hở, có một liên kết đôi C=C.",
          "no, mạch vòng."
        ],
        "ans": 2,
        "exp": "Alkene mạch hở có một liên kết đôi C=C."
      },
      {
        "q": "Alkyne là những hydrocarbon có đặc điểm",
        "opts": [
          "không no, mạch hở, có một liên kết ba C≡C.",
          "không no, mạch vòng, có một liên kết đôi C=C.",
          "không no, mạch hở, có một liên kết đôi C=C.",
          "không no, mạch hở, có hai liên kết ba C≡C."
        ],
        "ans": 0,
        "exp": "Alkyne mạch hở có một liên kết ba C≡C."
      },
      {
        "q": "Hợp chất nào sau đây là một alkyne?",
        "opts": [
          "CH3-CH2-CH2-CH3.",
          "CH3-CH=CH2.",
          "CH3-CH2-C≡CH.",
          "CH2=CH-CH=CH2."
        ],
        "ans": 2,
        "exp": "CH3CH2C≡CH chứa liên kết ba đầu mạch."
      },
      {
        "q": "Alkene CH3-CH=CH-CH3 có tên là",
        "opts": [
          "2-methylprop-2-ene.",
          "but-2-ene.",
          "but-1-ene.",
          "but-3-ene."
        ],
        "ans": 1,
        "exp": "Liên kết đôi nằm ở carbon số 2 nên tên là but-2-ene."
      },
      {
        "q": "Khi có mặt chất xúc tác Ni ở nhiệt độ thích hợp, alkene cộng hydrogen vào liên kết đôi tạo thành hợp chất nào dưới đây?",
        "opts": [
          "alkane.",
          "xycloalkane.",
          "alkyne.",
          "alkene lớn hơn."
        ],
        "ans": 0,
        "exp": "Hydrogen cộng vào liên kết đôi tạo hydrocarbon no tương ứng (alkane)."
      },
      {
        "q": "Chất nào sau đây có khả năng làm mất màu dung dịch bromine?",
        "opts": [
          "ethane.",
          "propane.",
          "butane.",
          "ethylene."
        ],
        "ans": 3,
        "exp": "Ethylene có liên kết đôi nên cộng Br2 làm mất màu dung dịch bromine."
      },
      {
        "q": "Các ankylbenzene hợp thành dãy đồng đẳng của benzene có công thức chung là",
        "opts": [
          "CnH2n-6 (n ≥ 2).",
          "CnH2n+2 (n ≥ 6).",
          "CnH2n-2 (n ≥ 2).",
          "CnH2n-6 (n ≥ 6)."
        ],
        "ans": 3,
        "exp": "Dãy đồng đẳng benzene (alkylbenzene đơn vòng) có công thức CnH2n−6, n ≥ 6."
      },
      {
        "q": "Công thức cấu tạo thu gọn của toluene là",
        "opts": [
          "C6H5-CH3.",
          "C6H5-CH2CH3.",
          "C6H5-CH=CH2.",
          "C6H5-CH(CH3)2."
        ],
        "ans": 0,
        "exp": "Toluene là methylbenzene, công thức C6H5CH3."
      },
      {
        "q": "Tính chất nào không phải của benzene?",
        "opts": [
          "Tác dụng với Br2 (to, FeBr3).",
          "Tác dụng với HNO3 (đ) /H2SO4(đ).",
          "Tác dụng với dung dịch KMnO4.",
          "Tác dụng với Cl2, as."
        ],
        "ans": 2,
        "exp": "Benzene không làm mất màu dung dịch KMnO4 ở điều kiện thường."
      },
      {
        "q": "Số đồng phân hydrocarbon thơm ứng với công thức phân tử C8H10 là",
        "opts": [
          "2.",
          "4.",
          "3.",
          "5."
        ],
        "ans": 1,
        "exp": "C8H10 có 4 đồng phân thơm: ethylbenzene và ba xylene."
      }
    ],
    "part2": [
      {
        "q": "Tiến hành thí nghiệm điều chế và thử tính chất của chất X theo các bước sau đây:",
        "items": [
          {
            "t": "a) Khi thay calcium carbide bằng aluminium carbide thì sản phẩm thu được giống nhau.",
            "ans": true
          },
          {
            "t": "b) Khí X có thể làm cho trái cây tươi lâu hơn.",
            "ans": false
          },
          {
            "t": "c) Khí X có thể làm nhạt màu dung dịch KMnO4 hoặc dung dịch bromine.",
            "ans": true
          },
          {
            "t": "d) Trong công nghiệp có thể điều chế khí X từ methane.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Ở điều kiện thường: benzene, toluene, xylene là chất lỏng không màu, trong suốt, dễ cháy, có mùi đặc trưng; naphthalene là chất rắn màu trắng, có mùi đặc trưng.",
        "items": [
          {
            "t": "a) Toluene (C6H5CH3) không tác dụng được với nước bromine, dung dịch thuốc tím ở điều kiện thường.",
            "ans": true
          },
          {
            "t": "b) Styrene (C6H5CH=CH2) tác dụng được với nước bromine, làm mất màu dung dịch thuốc tím ở điều kiện thường.",
            "ans": true
          },
          {
            "t": "c) Naphthalene (C10H8) tác dụng được với nước bromine, làm mất màu dung dịch thuốc tím ở điều kiện thường.",
            "ans": false
          },
          {
            "t": "d) Nitro hoá toluene tạo thành hỗn hợp hai sản phẩm chính là ortho và meta – nitrotoluene.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Cho các chất sau: neopentane, propene, acetylene.",
        "items": [
          {
            "t": "a) Cả 3 chất đều là chất khí ở điều kiện thường.",
            "ans": true
          },
          {
            "t": "b) Để phân biệt 3 chất trên ta dùng dung dịch brom.",
            "ans": false
          },
          {
            "t": "c) Có 1 chất tác dụng với dung dịch AgNO3 trong NH3 tạo kết tủa màu vàng nhạt.",
            "ans": true
          },
          {
            "t": "d) Có 1 chất có đồng phân hình học.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Da nhân tạo (PVC) được điều chế từ khí thiên nhiên theo sơ đồ:",
        "items": [
          {
            "t": "a) Công thức phân tử của B là C2H3Cl.",
            "ans": true
          },
          {
            "t": "b) Tỉ lệ số mol CH4 và số mol -(CH2-CHCl)-n là 2:1.",
            "ans": false
          },
          {
            "t": "c) Nhựa PVC được điều chế từ phản ứng trùng hợp vinyl chloride.",
            "ans": true
          },
          {
            "t": "d) Giá trị của V < 4000 m3.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      }
    ],
    "part3": [
      {
        "q": "Cho các công thức: CH4, C2H4, C2H2, C2H6, C3H8, C4H6, C5H12, C6H10, C6H6. Có bao nhiêu công thức là alkane?",
        "ans": "4",
        "exp": "Các alkane trong danh sách là CH4, C2H6, C3H8 và C5H12."
      },
      {
        "q": "Trong số các alkene có đồng phân cấu tạo C5H10, có bao nhiêu chất có đồng phân hình học?",
        "ans": "1",
        "exp": "Trong các alkene C5H10, chỉ pent-2-ene có hai nhóm thế khác nhau trên mỗi carbon của liên kết đôi nên có đồng phân hình học."
      },
      {
        "q": "Dẫn từ từ 8,4 gam hỗn hợp X gồm but-1-ene và but-2-ene lội chậm qua bình đựng dung dịch Br2, khi kết thúc phản ứng thấy có m gam brom phản ứng. Tính giá trị của m.",
        "ans": "24 g",
        "exp": "n alkene=8,4/56=0,15 mol; tỉ lệ cộng Br2 là 1:1 nên mBr2=0,15×160=24 g."
      },
      {
        "q": "Cho các hydrocarbon: (1) CH2=C(CH3)CH2CH3; (2) (CH3)2C=CHCH3; (3) CH2=C(CH3)CH=CH2; (4) (CH3)2CHC≡CH. Có bao nhiêu hydrocarbon phản ứng với HBr sinh ra sản phẩm chính là 2-bromo-2-methylbutane?",
        "ans": "2",
        "exp": "Xét quy tắc Markovnikov và cấu tạo từng hydrocarbon; có hai chất cho sản phẩm chính 2-bromo-2-methylbutane."
      },
      {
        "q": "Ứng với công thức phân tử C8H10 có bao nhiêu cấu tạo chứa vòng benzene?",
        "ans": "4",
        "exp": "C8H10 có bốn cấu tạo chứa vòng benzene: ethylbenzene và ba đồng phân xylene."
      },
      {
        "q": "Một trong những ứng dụng quan trọng của acetylene là để hàn, cắt kim loại. Muốn điều chế 33,6 lít khí acetylene (đktc) để hàn cắt kim loại, cần m gam đất đèn (chứa 80% calcium carbide). Giả sử các phản ứng xảy ra hoàn toàn. Tính giá trị của m?",
        "ans": "120 g",
        "exp": "n(C2H2)=33,6/22,4=1,5 mol; cần 1,5 mol CaC2 =96 g tinh khiết; đất đèn 80% nên m=96/0,8=120 g."
      }
    ]
  },
  "11_5": {
    "part1": [
      {
        "q": "Dẫn xuất halogen được tạo thành khi nào?",
        "opts": [
          "Khi thay thế nguyên tử hydrogen trong phân tử hydrocarbon bằng nguyên tử halogen.",
          "Khi thay thế nguyên tử carbon trong phân tử hydrocarbon bằng nguyên tử halogen.",
          "Khi thay thế nguyên tử sulfur trong phân tử dẫn xuất hydrocarbon bằng nguyên tử halogen.",
          "Khi thay thế nguyên tử oxygen trong phân tử dẫn xuất hydrocarbon bằng nguyên tử halogen."
        ],
        "ans": 0,
        "exp": "Dẫn xuất halogen hình thành khi thay thế H trong hydrocarbon bằng halogen."
      },
      {
        "q": "Chất nào dưới đây là dẫn xuất halogen của hydrocarbon?",
        "opts": [
          "Cl – CH2– COOH.",
          "C6H5– CH2– Cl.",
          "CH3– CH2– Mg – Br.",
          "CH3– CO – Cl."
        ],
        "ans": 1,
        "exp": "C6H5CH2Cl là dẫn xuất halogen của hydrocarbon."
      },
      {
        "q": "Số công thức cấu tạo có thể có ứng với các công thức phân tử C4H9Cl là",
        "opts": [
          "5.",
          "2.",
          "3.",
          "4."
        ],
        "ans": 3,
        "exp": "C4H9Cl có bốn đồng phân cấu tạo."
      },
      {
        "q": "Công thức tổng quát của alcohol no, đơn chức, mạch hở là",
        "opts": [
          "CnH2n+2O (n ≥ 1).",
          "CnH2nO2 (n ≥ 1).",
          "CnH2n-1O (n ≥ 1).",
          "CnH2n+1O2 (n ≥ 1)."
        ],
        "ans": 0,
        "exp": "Alcohol no, đơn chức, mạch hở có công thức CnH2n+2O."
      },
      {
        "q": "Bậc của alcohol được tính bằng",
        "opts": [
          "Số nhóm –OH có trong phân tử.",
          "Bậc C lớn nhất có trong phân tử.",
          "Bậc của C liên kết với nhóm –OH.",
          "Số C có trong phân tử alcohol."
        ],
        "ans": 2,
        "exp": "Bậc alcohol được xác định theo bậc của carbon gắn trực tiếp với nhóm –OH."
      },
      {
        "q": "Alcohol bị oxi hóa tạo ketone là",
        "opts": [
          "propan-2-ol.",
          "butan-1-ol.",
          "2-methyl propan-1-ol.",
          "propan-1-ol."
        ],
        "ans": 0,
        "exp": "Alcohol bậc II như propan-2-ol bị oxi hóa thành ketone."
      },
      {
        "q": "Oxi hóa alcohol nào sau đây không tạo aldehyde?",
        "opts": [
          "CH3OH.",
          "(CH3)2CHCH2OH.",
          "C2H5CH2OH.",
          "CH3CH(OH)CH3."
        ],
        "ans": 3,
        "exp": "Alcohol bậc II bị oxi hóa thành ketone, không tạo aldehyde."
      },
      {
        "q": "Sản phẩm chính thu được khi tách nước từ 3-methylbutan-2-ol là",
        "opts": [
          "3-methylbut-1-ene.",
          "2-methylbut-2-ene.",
          "3-methylbut-2-ene.",
          "2-methylbut-3-ene."
        ],
        "ans": 1,
        "exp": "Tách nước theo quy tắc ưu tiên tạo alkene bền hơn, sản phẩm chính là 2-methylbut-2-ene."
      },
      {
        "q": "Cho các alcohol CH3OH, C2H5OH, HOCH2-CH2OH, HOCH2-CH2-CH2OH, CH3-CH(OH)-CH2OH. Số alcohol phản ứng được với Cu(OH)2 ở nhiệt độ thường là",
        "opts": [
          "2.",
          "3.",
          "4.",
          "5."
        ],
        "ans": 1,
        "exp": "Các alcohol có ít nhất hai nhóm –OH kề nhau tạo phức xanh lam với Cu(OH)2; có ba chất thỏa mãn."
      },
      {
        "q": "Cho Na tác dụng vừa đủ với 1,24 gam hỗn hợp 3 alcohol đơn chức X, Y, Z thấy thoát ra 0,37185 lít khí H2 (đkc). Khối lượng muối sodium alcoholate thu được là",
        "opts": [
          "2,4 gam.",
          "1,9 gam.",
          "2,85 gam.",
          "3,8 gam"
        ],
        "ans": 1,
        "exp": "n(H2)=0,37185/24,79=0,015 mol; n alcohol=0,030 mol. Muối tăng khối lượng 22 g/mol so với alcohol."
      },
      {
        "q": "Phản ứng nào sau đây đúng ?",
        "opts": [
          "C2H5OH + HBr C2H5Br + H2O.",
          "C2H5OH + HBr C2H5OBr + H2.",
          "C2H5OH + NaOH C2H5ONa + H2O.",
          "C2H5OH + Na C2H5Na + H2O."
        ],
        "ans": 0,
        "exp": "Ethanol phản ứng với HBr theo phản ứng thế tạo bromoethane và nước."
      },
      {
        "q": "Kết quả thí nghiệm trong bài thực hành về alcohol – phenol của hai chất X và Y với thuốc thử được ghi ở bảng sau:\nPhát biểu đúng là",
        "opts": [
          "X là phenol và Y là glycerol.",
          "X là ethanol và Y là glycerol.",
          "X là phenol và Y là ethanol.",
          "X là glycerol và Y là ethanol."
        ],
        "ans": 0,
        "exp": "Phenol tạo kết tủa trắng với nước bromine; glycerol tạo dung dịch xanh lam với Cu(OH)2."
      },
      {
        "q": "Phenol là những hợp chất hữu cơ trong phân tử có nhóm -OH",
        "opts": [
          "liên kết trực tiếp với nguyên tử carbon của vòng benzene.",
          "liên kết trực tiếp với nguyên tử carbon bậc III.",
          "liên kết trực tiếp với nguyên tử carbon bậc II.",
          "liên kết trực tiếp với nguyên tử carbon bậc I."
        ],
        "ans": 0,
        "exp": "Phenol có nhóm –OH liên kết trực tiếp với carbon của vòng benzene."
      },
      {
        "q": "Dãy gồm với các chất đều tác dụng với phenol là",
        "opts": [
          "dung dịch NaCl, dung dịch NaOH, kim loại Na.",
          "ethyl alcohol, dung dịch bromine, kim loại Na.",
          "dung dịch bromine, kim loại Na, dung dịch NaOH.",
          "dung dịch NaOH, khí methane, ethyl alcohol."
        ],
        "ans": 2,
        "exp": "Phenol phản ứng với bromine, Na và NaOH."
      },
      {
        "q": "Nhỏ từ từ từng giọt bromine vào ống nghiệm chứa dung dịch phenol hiện tượng quan sát được là",
        "opts": [
          "nước bromine bị mất màu.",
          "xuất hiện kết tủa trắng.",
          "xuất hiện kết tủa trắng sau tan dần.",
          "xuất hiện kết tủa trắng và nước bromine bị mất màu."
        ],
        "ans": 3,
        "exp": "Phản ứng brom hóa phenol tạo 2,4,6-tribromophenol kết tủa trắng và làm mất màu bromine."
      }
    ],
    "part2": [
      {
        "q": "X có công thức CH3CH2Cl, được sử dụng để ngăn chặn cơn đau do tiêm và tiểu phẫu hoặc dùng để làm giảm đau tạm thời các chấn thương nhỏ khi chơi thể thao. Ethyl chloride cũng giúp giảm đau cơ bắp sau khi tập luyện kéo dài.",
        "items": [
          {
            "t": "a) Tên của dẫn xuất trên là ethyl chloro.",
            "ans": false
          },
          {
            "t": "b) X phản ứng với dung dịch NaOH ở điều kiện thích hợp tạo ethanol.",
            "ans": true
          },
          {
            "t": "c) Trong môi trường acid, X có thể tách HCl tạo thành ethene.",
            "ans": false
          },
          {
            "t": "d) X có nhiệt độ sôi cao hơn ethane.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Thực hiện thí nghiệm Copper(II) hydroxide tác dụng với alcohol đa chức",
        "items": [
          {
            "t": "a) Thí nghiệm chứng tỏ glycerol có các nhóm OH liền kề.",
            "ans": true
          },
          {
            "t": "b) Nếu thay glycerol bằng ethanol, hiện tượng vẫn tương tự.",
            "ans": false
          },
          {
            "t": "c) Có thể dùng thí nghiệm này để nhận biết glycerol và ethanol.",
            "ans": true
          },
          {
            "t": "d) Có thể dùng Cu(OH)2 để nhận biết methanol và ethylene glycol.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Geraniol có mùi thơm của hoa hồng và thường được sử dụng trong sản xuất nước hoa. Công thức của geraniol như hình dưới:",
        "items": [
          {
            "t": "a) Geraniol là alcohol thơm, đơn chức.",
            "ans": false
          },
          {
            "t": "b) Tên của geraniol là 3,7-dimethylocta-2,6-dien-1-ol.",
            "ans": true
          },
          {
            "t": "c) Công thức phân tử có dạng CnH2n-3OH.",
            "ans": true
          },
          {
            "t": "d) Oxi hoá 1 mol geraniol bằng CuO dư, đun nóng thu được 1 mol aldehyde.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Xylitol là một hợp chất hữu cơ được sử dụng như một chất tạo ngọt tự nhiên, có vị ngọt như đường nhưng có hàm lượng calo thấp nên được đưa thêm vào các sản phẩm chăm sóc răng miệng như kẹo cao su, kẹo bạc hà, thực phẩm ăn kiêng cho người bị bệnh tiểu đường. Xylitol có công thức cấu tạo như sau:",
        "items": [
          {
            "t": "a) Xylitol thuộc loại hợp chất alcohol đa chức.",
            "ans": true
          },
          {
            "t": "b) Xylitol có tan tốt trong nước do không tạo được liên kết hydrogen với nước.",
            "ans": false
          },
          {
            "t": "c) Công thức phân tử của xylitol là C5H12O5.",
            "ans": true
          },
          {
            "t": "d) Xylitol có 3 đồng phân alcohol.",
            "ans": false
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      }
    ],
    "part3": [
      {
        "q": "Số đồng phân alcohol có công thức phân tử C3H8O là bao nhiêu ?",
        "ans": "2",
        "exp": "C3H8O có hai alcohol cấu tạo: propan-1-ol và propan-2-ol."
      },
      {
        "q": "Cho các alcohol sau: CH3OH; C2H5OH; CH2OH-CH2OH; CH2OH-CHOH-CH2OH; CH2OH-CH2-CH2OH; C6H5CH2OH. Có bao nhiêu alcohol không hoà tan được Cu(OH)2",
        "ans": "4",
        "exp": "Chỉ ethylene glycol và glycerol có –OH kề nhau; 1,3-propanediol, methanol, ethanol và benzyl alcohol không hòa tan Cu(OH)2 theo phản ứng tạo phức."
      },
      {
        "q": "Xăng E5 chứa 5% thể tích ethanol hiện đang được sử dụng phổ biến ở nước ta để thay thế một phần xăng thông thường. Một người đi xe máy mua 2 lít xăng E5 để đổ vào bình chứa nhiên liệu. Tính thể tích (lít) ethanol có trong lượng xăng trên.",
        "ans": "0,1 L",
        "exp": "Xăng E5 chứa 5% ethanol theo thể tích; 2 L xăng E5 chứa 0,10 L ethanol. Đáp án gốc ghi 1, sai một bậc thập phân."
      },
      {
        "q": "Cho dãy các dung dịch sau: NaOH, NaHCO3, HCl, NaNO3, Br2. Có bao nhiêu dung dịch dung dịch trong dãy phản ứng được với phenol",
        "ans": "2",
        "exp": "Phenol phản ứng với NaOH và nước bromine; không phản ứng với NaHCO3, HCl hay NaNO3."
      },
      {
        "q": "Picric acid (2,4,6 - trinitrophenol) trước đây được sử dụng làm thuốc nổ. Để tổng hợp 114,5 g picric acid với hiệu suất 60%, người ta cần dùng bao nhiêu gam phenol phản ứng với hỗn hợp HNO3 đặc/H2SO4 đặc, dư. (Kết quả làm tròn đến phần mười)",
        "ans": "78,3 g",
        "exp": "n(picric acid)=114,5/229=0,5 mol; hiệu suất 60% nên n phenol cần=0,5/0,60=0,8333 mol; m≈78,3 g."
      },
      {
        "q": "Tính thể tích khí hydrogen (ở đkc) thu được khi cho 9,2 gam ethanol tác dụng với lượng Na dư (Kết quả làm tròn đến phần mười)",
        "ans": "2,5 L",
        "exp": "n ethanol=9,2/46=0,2 mol; nH2=0,1 mol; V=0,1×24,79≈2,5 L ở điều kiện chuẩn."
      }
    ]
  },
  "11_6": {
    "part1": [
      {
        "q": "Aldehyde là hợp chất hữu cơ có",
        "opts": [
          "nhóm -CHO liên kết trực tiếp với nguyên tử carbon hoặc nguyên tử hydrogen.",
          "nhóm -CHO chỉ liên kết trực tiếp với nguyên tử carbon.",
          "nhóm -CO liên kết trực tiếp với nguyên tử carbon hoặc nguyên tử hydrogen.",
          "nhóm -CO chỉ liên kết trực tiếp với nguyên tử carbon."
        ],
        "ans": 0,
        "exp": "Aldehyde có nhóm –CHO liên kết với carbon hoặc hydrogen (trường hợp HCHO)."
      },
      {
        "q": "Ketone là hợp chất hữu cơ có",
        "opts": [
          "nhóm -CHO liên kết trực tiếp với nguyên tử carbon hoặc nguyên tử hydrogen.",
          "nhóm -CHO chỉ liên kết trực tiếp với nguyên tử carbon.",
          "nhóm -CO liên kết với hai gốc hydrocarbon.",
          "nhóm -CO chỉ liên kết với một gốc hydrocarbon."
        ],
        "ans": 2,
        "exp": "Ketone có nhóm carbonyl >C=O liên kết với hai gốc hydrocarbon."
      },
      {
        "q": "CH3CHO khi phản ứng với dd AgNO3/NH3 thu được muối B là",
        "opts": [
          "(NH4)2CO3.",
          "CH3COONH4.",
          "CH3COOAg.",
          "NH4NO3."
        ],
        "ans": 1,
        "exp": "Phản ứng tráng bạc của CH3CHO tạo muối ammonium acetate trong môi trường ammonia."
      },
      {
        "q": "C4H8O có bao nhiêu đồng phân là aldehyde mạch hở?",
        "opts": [
          "3.",
          "2.",
          "1.",
          "4."
        ],
        "ans": 1,
        "exp": "Aldehyde mạch hở C4H8O có butanal và 2-methylpropanal."
      },
      {
        "q": "Hợp chất nào sau đây là aldehyde?",
        "opts": [
          "CH2=CH−CH2OH.",
          "CH2=CH−CHO.",
          "CH2=CH−COOH.",
          "CH2=CH−COOCH3."
        ],
        "ans": 1,
        "exp": "CH2=CH–CHO chứa nhóm aldehyde –CHO."
      },
      {
        "q": "Aldehyde bị khử khi tác dụng với",
        "opts": [
          "H2/Ni, to.",
          "AgNO3/NH3.",
          "Br2.",
          "Cu(OH)2."
        ],
        "ans": 0,
        "exp": "Hydrogen hóa aldehyde bằng H2/Ni tạo alcohol, tức aldehyde bị khử."
      },
      {
        "q": "Carboxylic acid là",
        "opts": [
          "các hợp chất hữu cơ trong phân tử có nhóm -COOH liên kết với nguyên tử carbon hoặc nguyên tử hydrogen.",
          "các hợp chất hữu cơ trong phân tử có nhóm -COOH chỉ liên kết với nguyên tử carbon.",
          "các hợp chất vô cơ trong phân tử có nhóm -COOH liên kết với nguyên tử carbon hoặc nguyên tử hydrogen.",
          "các hợp chất vô cơ trong phân tử có nhóm -COOH chỉ liên kết với nguyên tử carbon."
        ],
        "ans": 0,
        "exp": "Carboxylic acid là hợp chất hữu cơ có nhóm –COOH gắn với carbon hoặc hydrogen."
      },
      {
        "q": "Acid có trong nọc kiến là",
        "opts": [
          "Acetic acid.",
          "Formic acid.",
          "Butyric acid.",
          "Oxalic acid."
        ],
        "ans": 1,
        "exp": "Acid formic (methanoic acid) có trong nọc kiến."
      },
      {
        "q": "Acid có trong giấm ăn là",
        "opts": [
          "Acetic acid.",
          "Formic acid.",
          "Butyric acid.",
          "Oxalic acid."
        ],
        "ans": 0,
        "exp": "Acid acetic (ethanoic acid) là acid chính trong giấm ăn."
      },
      {
        "q": "Công thức chung của carboxylic acid đơn chức là",
        "opts": [
          "R-COOH.",
          "R-OH.",
          "R-CHO.",
          "R-CO."
        ],
        "ans": 0,
        "exp": "Carboxylic acid đơn chức có dạng R–COOH."
      },
      {
        "q": "Liên kết O-H trong carboxylic acid phân cực hơn so với alcohol, phenol do",
        "opts": [
          "nhóm -C=O là nhóm đẩy electron.",
          "nhóm -C=O là nhóm hút electron.",
          "nhóm -OH là nhóm hút electron.",
          "nhóm -OH là nhóm đẩy electron."
        ],
        "ans": 1,
        "exp": "Nhóm carbonyl hút electron làm liên kết O–H phân cực hơn."
      },
      {
        "q": "Số đồng phân acid ứng với công thức C4H8O2 là",
        "opts": [
          "2.",
          "3.",
          "4.",
          "6."
        ],
        "ans": 0,
        "exp": "C4H8O2 có hai acid đơn chức mạch hở: butanoic acid và 2-methylpropanoic acid."
      },
      {
        "q": "Dung dịch acetic acid phản ứng được với tất cả các chất trong dãy nào sau đây?",
        "opts": [
          "Cu, CuO, HCl.",
          "NaOH, Cu, NaCl.",
          "Na, NaCl, CuO.",
          "NaOH, Na, CaCO3."
        ],
        "ans": 3,
        "exp": "Acetic acid phản ứng với NaOH, Na và CaCO3."
      },
      {
        "q": "Trung hòa 400 ml dung dịch acetic acid 0,5M bằng dung dịch NaOH 0,5M. Thể tích dung dịch NaOH cần dùng là",
        "opts": [
          "100 ml.",
          "200 ml.",
          "300 ml.",
          "400 ml."
        ],
        "ans": 3,
        "exp": "n acid = 0,4×0,5 = 0,2 mol; cần 0,2 mol NaOH, tương ứng 0,4 L dung dịch 0,5 M."
      },
      {
        "q": "Phương pháp nào sau đây được dùng để sản xuất giấm ăn?",
        "opts": [
          "2CH3CHO + O2 2CH3COOH",
          "CH3COOCH3 + H2O CH3COOH + CH3OH",
          "C2H2 + H2O CH3COOH + CH3OH",
          "C2H5OH + O2 CH3COOH + H2O"
        ],
        "ans": 3,
        "exp": "Giấm ăn được sản xuất bằng lên men/oxi hóa ethanol thành acetic acid."
      },
      {
        "q": "Hydro hóa hoàn toàn 3,0 gam một aldehyde A được 3,2 gam alcohol. A có công thức phân tử là",
        "opts": [
          "CH2O.",
          "C2H4O.",
          "C3H6O.",
          "C2H2O2."
        ],
        "ans": 0,
        "exp": "Khối lượng tăng 0,2 g là do cộng H2; n aldehyde = 0,1 mol nên M = 30 g/mol, là HCHO."
      }
    ],
    "part2": [
      {
        "q": "Giấm ăn được dùng phồ biến trong chế biến thực phẩm, có chứa acetic acid với hàm lượng 4-8% về thể tích.",
        "items": [
          {
            "t": "a) acetic acid có công thức phân tử là C2H4O2.",
            "ans": true
          },
          {
            "t": "b) acetic acid phản ứng được với các chất : Zn, CuO, NaCl.",
            "ans": false
          },
          {
            "t": "c) Acetic acid là acid yếu nên không phản ứng được với đá vôi.",
            "ans": false
          },
          {
            "t": "d) Nhiệt độ sô của các chất giảm dần theo dãy sau : acetic acid > ethanol > ethanal.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      },
      {
        "q": "Hợp chất hữu cơ (X) có công thức phân tử là C3H4O2. (X) tác dụng được với dung dịch sodium carbonate và dung dịch bromine.",
        "items": [
          {
            "t": "a) X là một alcohol – OH.",
            "ans": false
          },
          {
            "t": "b) X có công thức cấu tạo thu gọn CH2 = CH - COOH.",
            "ans": true
          },
          {
            "t": "c) X phản ứng được với dung dịch NaOH và kim loại Cu.",
            "ans": false
          },
          {
            "t": "d) Dung dịch X làm quỳ tím hóa đỏ.",
            "ans": true
          }
        ],
        "exp": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng."
      }
    ],
    "part3": [
      {
        "q": "Cho 30 gam hỗn hợp 3 acid gồm HCOOH, CH3COOH, CH2=CH-COOH tác dụng vừa hết với dung dịch NaHCO3 thu được 14,874 lít CO2 (đkc ở 25°C, 1 bar), khối lượng muối khan có trong dung dịch sau phản ứng là bao nhiêu? (Kết quả làm tròn đến phần mười)",
        "ans": "43,2 g",
        "exp": "Mỗi mol acid đơn chức tạo một mol muối sodium, tăng khối lượng 22 g/mol; n acid=nCO2=14,874/24,79=0,6 mol; m muối=30+0,6×22=43,2 g."
      },
      {
        "q": "Để trung hòa 40 ml giấm ăn cần 25 ml dung dịch NaOH 1M. Biết khối lượng riêng của giấm là 1 g/ml. Tính nồng độ % của mẫu giấm ăn này. (Kết quả làm tròn đến phần trăm)",
        "ans": "3,75%",
        "exp": "n acid=0,025 mol; m CH3COOH=1,5 g; khối lượng mẫu=40 g nên C%=3,75%."
      },
      {
        "q": "Cho 4,5 gam một aldehyde HCHO đơn chức phản ứng hoàn toàn với lượng dư AgNO3/NH3 thu được m gam Ag. Giá trị m là bao nhiêu? (Kết quả làm tròn đến phần mười)",
        "ans": "64,8 g",
        "exp": "n HCHO=4,5/30=0,15 mol; 1 mol HCHO tạo 4 mol Ag, nên mAg=0,60×108=64,8 g."
      },
      {
        "q": "Để trung hòa 6,72 gam một carboxylic acid no, đơn chức, mạch hở X cần dùng 200 gam dung dịch sodium hydroxide 2,24 %. Tính phân tử khối của carboxylic acid (X).",
        "ans": "60",
        "exp": "m NaOH=4,48 g, n=0,112 mol; acid đơn chức có n=0,112 mol, M=6,72/0,112=60."
      },
      {
        "q": "Citric acid được tìm thấy trong quả chanh có công thức cấu tạo như sau:\nThể tích của dung dịch sodium hydroxide (NaOH) 0,4 mol/l cần dùng để trung hòa 0,005 mol citric acid là bao nhiêu ml? (Kết quả làm tròn đến phần mười)",
        "ans": "37,5 mL",
        "exp": "Citric acid có ba nhóm –COOH; nNaOH=3×0,005=0,015 mol; V=0,015/0,4=0,0375 L."
      }
    ]
  }
};

export const GRADE_11_REVIEW_ITEMS: Grade11ReviewItem[] = [
  {
    "id": "11-01-MCQ-14",
    "chapterId": "11_1",
    "chapterTitle": "Cân bằng hóa học",
    "part": "I",
    "question": "Trong số các chất sau : HNO2, CH3COOH, KMnO4, C6H6, saccharose, C2H5OH, SO2, Cl2, NaClO, NaOH, H2S. Số chất thuộc loại chất điện li là",
    "options": [
      "8.",
      "7.",
      "9.",
      "10."
    ],
    "suggestedAnswer": "B",
    "explanation": "Nếu tính SO2 là chất điện li do tạo H2SO3 trong nước thì có 7 chất; theo cách phân loại chất điện li thông dụng, SO2 không được xếp trực tiếp là chất điện li và số lượng sẽ khác. Cần đối chiếu quy ước trong tài liệu/đáp án gốc.",
    "issue": "Câu đếm chất điện li có cách phân loại SO2 cần thống nhất theo quy ước sách/đáp án của tổ chuyên môn; đáp án nguồn đánh dấu B (7)."
  },
  {
    "id": "11-02-TF-02",
    "chapterId": "11_2",
    "chapterTitle": "Nitrogen – Sulfur",
    "part": "II",
    "question": "Cho cân bằng hoá học sau: [Phương trình cân bằng trong hình bị thiếu khi trích xuất; kiểm tra trang 41.]",
    "statements": [
      {
        "t": "a) Phản ứng trên là phản ứng thu nhiệt.",
        "ans": false
      },
      {
        "t": "b) Khi phản ứng đạt đến trạng thái cân bằng, hỗn hợp chất có chứa N2, H2 và NH3.",
        "ans": true
      },
      {
        "t": "c) Cân bằng trên dịch chuyển theo chiều thuận khi tăng áp suất và giảm nhiệt độ.",
        "ans": true
      },
      {
        "t": "d) Khi tăng nhiệt độ thì tỉ khối của hỗn hợp phản ứng sẽ tăng.",
        "ans": false
      }
    ],
    "explanation": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng.",
    "issue": "Phương trình cân bằng được chèn dạng hình, không có trong phần văn bản trích xuất."
  },
  {
    "id": "11-03-TF-02",
    "chapterId": "11_3",
    "chapterTitle": "Đại cương về hóa học hữu cơ",
    "part": "II",
    "question": "Cho hợp chất hữu cơ X công thức cấu tạo sau: [Lưu ý: công thức cấu tạo X bị thiếu trong bản trích xuất; cần đối chiếu hình/trang 44.]",
    "statements": [
      {
        "t": "a) X có 3 nguyên tử carbon trong phân tử.",
        "ans": false
      },
      {
        "t": "b) Có 3 đồng phân cấu tạo có cùng công thức phân tử với X.",
        "ans": true
      },
      {
        "t": "c) Công thức đơn giản nhất của X là C2H5O.",
        "ans": false
      },
      {
        "t": "d) Đồng đẳng kế tiếp của X có tỉ khối so với He là 18,5.",
        "ans": true
      }
    ],
    "explanation": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng.",
    "issue": "Công thức cấu tạo X trong câu đúng-sai bị mất khi trích xuất."
  },
  {
    "id": "11-03-TF-03",
    "chapterId": "11_3",
    "chapterTitle": "Đại cương về hóa học hữu cơ",
    "part": "II",
    "question": "Phân tích thành phần nguyên tố của hợp chất hữu cơ X thu được kết quả %C và %H (theo khối lượng) lần lượt là và 15,79%. Phân tử khối của hợp chất X này được xác định thông qua kết quả phổ khối lượng như hình bên dưới với peak ion phân tử có giá trị m/z lớn nhất. [Lưu ý: %C và phổ MS bị mất dữ liệu khi trích xuất; cần đối chiếu hình/trang 44.]",
    "statements": [
      {
        "t": "a) Phân tử khối của chất X bằng 114.",
        "ans": true
      },
      {
        "t": "b) Công thức đơn giản nhất của X là C4H9.",
        "ans": true
      },
      {
        "t": "c) Công thức phân tử của chất X là C8H18.",
        "ans": true
      },
      {
        "t": "d) Chất X có 5 đồng phân cấu tạo.",
        "ans": false
      }
    ],
    "explanation": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng.",
    "issue": "Phần trăm carbon và phổ MS bị mất dữ liệu trong bản trích xuất."
  },
  {
    "id": "11-03-SA-06",
    "chapterId": "11_3",
    "chapterTitle": "Đại cương về hóa học hữu cơ",
    "part": "III",
    "question": "Số đồng phân mạch hở ứng với công thức phân tử C3H6O là bao nhiêu?",
    "suggestedAnswer": "Cần rà soát",
    "explanation": "Đáp án gốc 3 có thể thiếu các đồng phân chứa nhóm carbonyl/alkenol/ether; cần xác định phạm vi loại hợp chất được tính. Không tự động chốt đáp án.",
    "issue": "Đáp án nguồn là 3 nhưng câu hỏi đếm đồng phân mạch hở C3H6O chưa nêu rõ phạm vi nhóm chức; có thể có nhiều cấu tạo hơn nếu xét mọi nhóm chức."
  },
  {
    "id": "11-04-MCQ-05",
    "chapterId": "11_4",
    "chapterTitle": "Hydrocarbon",
    "part": "I",
    "question": "Bậc của nguyên tử carbon đánh dấu (*) trong hợp chất sau là",
    "options": [
      "bậc I.",
      "bậc II.",
      "bậc III.",
      "bậc IV."
    ],
    "suggestedAnswer": "Chưa có",
    "explanation": "Hình cấu tạo có dấu (*) không được trích xuất thành văn bản; cần xem lại hình ở trang 46 của tài liệu gốc để chốt bậc carbon.",
    "issue": "Hình cấu tạo có dấu (*) không trích xuất được."
  },
  {
    "id": "11-05-MCQ-16",
    "chapterId": "11_5",
    "chapterTitle": "Dẫn xuất halogen – Alcohol – Phenol",
    "part": "I",
    "question": "Cho dung dịch bromine dư vào a gam dung dịch phenol (C6H5OH), thu được 33,1 gam kết tủa. Giá trị của a là",
    "options": [
      "4,7 gam.",
      "47 gam.",
      "9,4 gam.",
      "94 gam."
    ],
    "suggestedAnswer": "C",
    "explanation": "Tính từ 33,1 g 2,4,6-tribromophenol thu được 9,4 g phenol. Tuy nhiên đề hỏi khối lượng dung dịch phenol nhưng không nêu nồng độ, nên phương án C chỉ đúng nếu hỏi khối lượng phenol nguyên chất.",
    "issue": "Đề hỏi khối lượng dung dịch phenol nhưng không cho nồng độ; phép tính cho khối lượng phenol nguyên chất là 9,4 g."
  },
  {
    "id": "11-06-TF-02",
    "chapterId": "11_6",
    "chapterTitle": "Hợp chất carbonyl – Carboxylic acid",
    "part": "II",
    "question": "Phổ hồng ngoại (IR) của hợp chất hữu cơ (Y) có công thức phân tử là C2H4O2 như hình bên dưới. Chất (Y) này được sử dụng trong nhiều ngành công nghiệp khác nhau như tạo ra polymer trong công nghiệp sản xuất sơn, chất kết dính, là dung môi hoà tan các chất hoá học, sản xuất và bảo quản thực phẩm, đặc biệt dùng để sản xuất giấm ăn. Hình bên dưới là phổ hồng ngoại (IR) của chất Y: [Phổ IR không được trích xuất; cần đối chiếu hình trang 54.]",
    "statements": [
      {
        "t": "a) Pick A ứng với dao động đặc trưng cho nhóm O-H trong phân tử Y.",
        "ans": true
      },
      {
        "t": "b) Pick D ứng với dao động đặc trưng cho nhóm C=O trong phân tử Y.",
        "ans": true
      },
      {
        "t": "c) Hợp chất Y có chứa một loại nhóm chức.",
        "ans": false
      },
      {
        "t": "d) Chất Y là hợp chất hữu cơ mạch hở.",
        "ans": true
      }
    ],
    "explanation": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng.",
    "issue": "Phổ IR trong câu hỏi bị mất khi trích xuất."
  },
  {
    "id": "11-06-TF-04",
    "chapterId": "11_6",
    "chapterTitle": "Hợp chất carbonyl – Carboxylic acid",
    "part": "II",
    "question": "Cho X, Y, Z, T là các chất khác nhau trong số 4 chất: HCOOH; CH3COOH; HCl; C6H5OH. Giá trị pH của các dung dịch trên cùng nồng độ 0,01M, ở 25oC đo được như sau: [Bảng pH bị mất khi trích xuất; các ký hiệu X/Y/Z/T cần đối chiếu trang 54.]",
    "statements": [
      {
        "t": "a) X tạo kết tủa trắng với nước bromine.",
        "ans": true
      },
      {
        "t": "b) Y được điều chế trực tiếp từ ethyl alcohol.",
        "ans": false
      },
      {
        "t": "c) T có thể cho phản ứng tráng bạc.",
        "ans": false
      },
      {
        "t": "d) Z tạo kết tủa trắng với dung dịch AgNO3.",
        "ans": true
      }
    ],
    "explanation": "Đáp án Đúng/Sai được giữ theo ký hiệu trong tài liệu nguồn; nên đối chiếu nội dung và dữ kiện thí nghiệm trước khi sử dụng.",
    "issue": "Bảng pH bị mất khi trích xuất nên chưa thể kiểm chứng việc gán X/Y/Z/T."
  },
  {
    "id": "11-06-SA-01",
    "chapterId": "11_6",
    "chapterTitle": "Hợp chất carbonyl – Carboxylic acid",
    "part": "III",
    "question": "Cho các phản ứng sau:\nCó bao nhiêu phản ứng sản phẩm tạo thành aldehyde",
    "suggestedAnswer": "2",
    "explanation": "Đếm các phương trình trong danh sách tạo aldehyde; đáp án gốc là 2, nhưng sơ đồ phản ứng trong bản trích xuất bị thiếu nên cần kiểm tra hình gốc.",
    "issue": "Sơ đồ phản ứng nằm trong hình và không trích xuất được."
  }
];
