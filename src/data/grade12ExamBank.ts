import { ChapterExamData } from '../types';

export const GRADE_12_EXAM_BANK: Record<string, ChapterExamData> = {
  "12_1": {
    "part1": [
      {
        "q": "Chất nào sau đây là ester?",
        "opts": [
          "HCOOH.",
          "CH3CHO.",
          "CH3OH.",
          "CH3COOC2H5."
        ],
        "ans": 3,
        "exp": "CH3COOC2H5 (ethyl acetate) có nhóm chức -COO- liên kết với gốc hydrocarbon nên là ester. HCOOH là carboxylic acid, CH3CHO là aldehyde, CH3OH là alcohol."
      },
      {
        "q": "Ester nào sau đây tác dụng với NaOH thu được ancol methylic (methyl alcohol)?",
        "opts": [
          "HCOOC2H3.",
          "C2H5COOCH3.",
          "CH3COOC3H7.",
          "CH3COOC2H5."
        ],
        "ans": 1,
        "exp": "C2H5COOCH3 + NaOH -> C2H5COONa + CH3OH (methyl alcohol)."
      },
      {
        "q": "Phản ứng đặc trưng của ester là",
        "opts": [
          "phản ứng trùng hợp.",
          "phản ứng thủy phân.",
          "phản ứng cộng.",
          "phản ứng este hóa."
        ],
        "ans": 1,
        "exp": "Phản ứng hóa học đặc trưng của ester là phản ứng thủy phân (trong môi trường acid hoặc môi trường kiềm)."
      },
      {
        "q": "Trong các hợp chất sau, hợp chất nào là chất béo?",
        "opts": [
          "(C2H3COO)3C3H5.",
          "(C17H35COO)3C3H5.",
          "(C2H5COO)3C3H5.",
          "(C6H5COO)3C3H5."
        ],
        "ans": 1,
        "exp": "Chất béo là triester của glycerol với acid béo (acid monocarboxylic mạch không phân nhánh, thường có số nguyên tử C chẵn từ 12 đến 24). (C17H35COO)3C3H5 là tristearin."
      },
      {
        "q": "Thủy phân ester X trong môi trường kiềm, thu được sodium acetate và alcohol ethylic (ethyl alcohol). Công thức của X là",
        "opts": [
          "C2H3COOC2H5.",
          "CH3COOCH3.",
          "C2H5COOCH3.",
          "CH3COOC2H5."
        ],
        "ans": 3,
        "exp": "Sodium acetate (CH3COONa) + ethyl alcohol (C2H5OH) -> ester ban đầu là CH3COOC2H5."
      },
      {
        "q": "Thủy phân ester có công thức phân tử C4H8O2 (với xúc tác acid), thu được 2 sản phẩm hữu cơ X và Y. Từ X có thể điều chế trực tiếp ra Y. Vậy chất X là",
        "opts": [
          "formic acid.",
          "ethyl acetate.",
          "methanol.",
          "ethanol."
        ],
        "ans": 3,
        "exp": "Ester là CH3COOC2H5. Thủy phân cho X là C2H5OH (ethanol) và Y là CH3COOH (acetic acid). Lên men giấm C2H5OH + O2 -> CH3COOH + H2O."
      },
      {
        "q": "Chất hữu cơ G được dùng phổ biến trong lĩnh vực mĩ phẩm và phụ gia thực phẩm. Khi thuỷ phân hoàn toàn bất kì chất béo nào đều thu được G. Xác định chất G?",
        "opts": [
          "Ethanol.",
          "Ethylene glycol.",
          "Glycerol.",
          "Methanol."
        ],
        "ans": 2,
        "exp": "Chất béo là triester của glycerol với các acid béo nên thủy phân hoàn toàn chất béo luôn thu được glycerol (C3H5(OH)3)."
      },
      {
        "q": "Ethyl acetate là một loại ester có trong thành phần của nước hoa, giúp lưu lại mùi hương trên da lâu hơn. Số nguyên tử Hydrogen trong phân tử ethyl acetate là",
        "opts": [
          "4.",
          "6.",
          "8.",
          "10."
        ],
        "ans": 2,
        "exp": "Ethyl acetate có công thức CH3COOC2H5 (C4H8O2), có 8 nguyên tử H."
      },
      {
        "q": "Cho salicylic acid (hay 2-hydroxybenzoic acid) phản ứng với methyl alcohol có mặt sulfuric acid làm xúc tác, thu được methyl salicylate (C8H8O3) dùng làm chất giảm đau (có trong miếng dán giảm đau khi vận động hoặc chơi thể thao). Công thức cấu tạo thu gọn của methyl salicylate là",
        "opts": [
          "HOC6H4COOCH3.",
          "HOC6H4COOC2H5.",
          "C6H5COOCH3.",
          "CH3COOC6H4OH."
        ],
        "ans": 0,
        "exp": "HOC6H4COOH + CH3OH ⇌ HOC6H4COOCH3 + H2O (nhóm -COOH của salicylic acid phản ứng ester hóa với CH3OH)."
      },
      {
        "q": "Nguyên liệu nào sau đây dùng để điều chế chất giặt rửa tự nhiên?",
        "opts": [
          "Dầu thực vật.",
          "Alkane lấy từ dầu mỏ.",
          "Quả bồ hòn.",
          "Mỡ động vật."
        ],
        "ans": 2,
        "exp": "Quả bồ hòn, quả bồ kết chứa saponin tạo bọt tự nhiên, dùng làm chất giặt rửa tự nhiên. Dầu thực vật/mỡ động vật dùng làm xà phòng; alkane dầu mỏ dùng làm chất giặt rửa tổng hợp."
      },
      {
        "q": "Chất nào sau đây là thành phần chính của xà phòng?",
        "opts": [
          "CH3(CH2)3COONa.",
          "CH3(CH2)11COONa.",
          "CH3(CH2)14COONa.",
          "CH3(CH2)16COONa."
        ],
        "ans": 3,
        "exp": "Thành phần chính của xà phòng là muối sodium hoặc potassium của acid béo (như sodium stearate CH3[CH2]16COONa, sodium palmitate CH3[CH2]14COONa). Sodium stearate là đại diện tiêu biểu."
      },
      {
        "q": "Chất nào sau đây là thành phần chính của chất giặt rửa tổng hợp?",
        "opts": [
          "C3H5(OH)3.",
          "CH3(CH2)16COONa.",
          "CH3(CH2)3COONa.",
          "CH3(CH2)11C6H4SO3Na."
        ],
        "ans": 3,
        "exp": "Sodium dodecylbenzenesulfonate (CH3[CH2]11C6H4SO3Na) là muối alkylbenzenesulfonate, thành phần chính của chất giặt rửa tổng hợp."
      },
      {
        "q": "Chất giặt rửa tự nhiên như bồ hòn, bồ kết có ưu điểm nào sau đây?",
        "opts": [
          "Ít gây ô nhiễm môi trường.",
          "Rẻ tiền, dễ kiếm nên dễ sản xuất ở quy mô công nghiệp.",
          "Lành tính, không gây kích ứng da, không gây ô nhiễm môi trường.",
          "Giặt được trong nước cứng."
        ],
        "ans": 2,
        "exp": "Chất giặt rửa tự nhiên lành tính với da, dễ phân hủy sinh học nên không gây ô nhiễm môi trường (nhược điểm là khó sản xuất quy mô công nghiệp lớn)."
      },
      {
        "q": "Trong quá trình sản xuất xà phòng từ chất béo sau khi đổ dung dịch NaCl bão hòa vào dung dịch. Phát biểu nào sau đây là đúng?",
        "opts": [
          "Chất rắn màu trắng nổi lên là xà phòng.",
          "Chất lỏng phía dưới là NaCl bão hòa.",
          "Glycerol nổi lên trên.",
          "Xà phòng lắng xuống đáy."
        ],
        "ans": 0,
        "exp": "Dung dịch NaCl bão hòa có khối lượng riêng lớn hơn và làm giảm độ tan của muối sodium của acid béo, giúp xà phòng kết tinh nổi lên trên dưới dạng lớp rắn màu trắng."
      },
      {
        "q": "Vinyl acetate monomer (VAM) là nguyên liệu tổng hợp poly(vinyl acetate) được sử dụng trong sản xuất các loại keo dán, sơn, màng bọc gỗ và các sản phẩm khác liên quan đến bám dính. Công thức cấu tạo thu gọn của vinyl acetate là",
        "opts": [
          "C2H5COOCH3.",
          "HCOOC2H5.",
          "CH3COOCH=CH2.",
          "CH3COOCH3."
        ],
        "ans": 2,
        "exp": "Vinyl acetate tạo bởi gốc acetate (CH3COO-) và gốc vinyl (-CH=CH2) nên công thức là CH3COOCH=CH2."
      },
      {
        "q": "Phản ứng điều chế xà phòng từ chất béo được gọi là phản ứng",
        "opts": [
          "ester hóa.",
          "hydrate hóa.",
          "trung hòa.",
          "xà phòng hóa."
        ],
        "ans": 3,
        "exp": "Phản ứng thủy phân ester/chất béo trong môi trường kiềm được gọi là phản ứng xà phòng hóa."
      },
      {
        "q": "Cho 1 ml ethyl alcohol, 1 ml acetic acid và 1 giọt sulfuric acid đặc vào ống nghiệm. Lắc đều và đun nhẹ trên ngọn lửa đèn cồn, sau đó làm lạnh rồi thêm vào ống nghiệm 2 ml dung dịch NaCl bão hoà. Hiện tượng quan sát được là",
        "opts": [
          "dung dịch phân thành 2 lớp.",
          "xuất hiện chất rắn màu trắng kết tinh.",
          "dung dịch chuyển thành vẩn đục.",
          "không có hiện tượng gì."
        ],
        "ans": 0,
        "exp": "Ester ethyl acetate tạo thành nhẹ hơn nước và không tan trong dung dịch NaCl bão hòa nên nổi lên trên, làm chất lỏng phân thành 2 lớp."
      },
      {
        "q": "Tiến hành thí nghiệm xà phòng hóa chất béo:\nBước 1: Cho vào bát sứ nhỏ khoảng 2 ml dầu dừa và 6 ml dung dịch NaOH 40%.\nBước 2: Đun sôi nhẹ hỗn hợp, liên tục khuấy đều bằng đũa thủy tinh khoảng 30 phút và thỉnh thoảng thêm nước cất để giữ cho thể tích hỗn hợp không đổi rồi để nguội hỗn hợp.\nBước 3: Rót thêm vào hỗn hợp 7 - 10 ml dung dịch NaCl bão hòa nóng, khuấy nhẹ rồi để yên hỗn hợp.\nPhát biểu nào sau đây đúng?",
        "opts": [
          "Sau bước 3, thấy có lớp chất rắn màu trắng nổi lên là glycerol.",
          "Thêm dung dịch NaCl bão hòa nóng để làm tăng hiệu suất phản ứng.",
          "Ở bước 2, nếu không thêm nước cất, hỗn hợp bị cạn khô thì phản ứng thủy phân không xảy ra.",
          "Trong thí nghiệm này, có thể thay dầu dừa bằng dầu nhờn bôi trơn máy."
        ],
        "ans": 2,
        "exp": "A sai (lớp chất rắn nổi lên là xà phòng); B sai (thêm NaCl bão hòa để tách xà phòng ra khỏi dung dịch); D sai (dầu nhờn bôi trơn là hydrocarbon, không bị xà phòng hóa); C đúng vì phản ứng thủy phân cần môi trường nước."
      }
    ],
    "part2": [
      {
        "q": "Methyl butanoate là ester có mùi táo, thực hiện phản ứng điều chế methyl butanoate trình tự sau:\n- Bước 1: Cho 2 mL methyl alcohol, 2 mL butanoic acid nguyên chất và 2 giọt sulfuric acid đặc vào ống nghiệm khô.\n- Bước 2: Lắc đều, đun cách thủy hỗn hợp 5-6 phút trong nồi nước nóng.\n- Bước 3: Để nguội, rồi rót hỗn hợp sản phẩm vào ống nghiệm chứa 2 mL dung dịch NaCl bão hòa.",
        "items": [
          {
            "t": "a) Phản ứng điều chế ester ở trên là phản ứng thuận nghịch.",
            "ans": true
          },
          {
            "t": "b) Mục đích chính của việc cho dung dịch NaCl bão hòa nhằm tránh sự phân hủy sản phẩm.",
            "ans": false
          },
          {
            "t": "c) Ở bước 2 xảy ra phản ứng ester hóa, giải phóng hơi có mùi thơm của táo.",
            "ans": true
          },
          {
            "t": "d) Tách methyl butanoate từ hỗn hợp sau bước 3 bằng phương pháp chiết.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: phản ứng ester hóa là thuận nghịch. (b) Sai: thêm NaCl bão hòa để làm tăng khối lượng riêng dung dịch và giảm độ tan của ester, giúp ester nổi lên trên tách lớp dễ dàng. (c) Đúng: tạo methyl butanoate có mùi táo. (d) Đúng: ester tách lớp lỏng nổi trên bề mặt nên dùng phễu chiết để tách."
      },
      {
        "q": "Chất béo là nguồn cung cấp và dự trữ năng lượng ở người và động vật. Chất béo khi được chuyển hoá sẽ cung cấp năng lượng nhiều hơn carbohydrate ở dạng tinh bột hoặc đường.",
        "items": [
          {
            "t": "a) Các chất béo thường không tan trong nước và nhẹ hơn nước.",
            "ans": true
          },
          {
            "t": "b) Chất béo là triester của glycerol với các acid đơn chức.",
            "ans": false
          },
          {
            "t": "c) Cho dầu ăn vào nước, lắc đều, sau đó thu được dung dịch đồng nhất.",
            "ans": false
          },
          {
            "t": "d) Phản ứng hydrogen hoá chất béo dùng để chuyển gốc acid béo không no thành gốc acid béo no.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng. (b) Sai: phải là triester của glycerol với các acid béo (acid monocarboxylic mạch dài, không phân nhánh). (c) Sai: dầu ăn không tan và nhẹ hơn nước nên phân lớp. (d) Đúng: cộng H2 vào nối đôi C=C chuyển chất béo lỏng (không no) thành chất béo rắn (no)."
      },
      {
        "q": "Xà phòng và chất giặt rửa đều được sử dụng rộng rãi trong đời sống.",
        "items": [
          {
            "t": "a) Xà phòng là hỗn hợp muối sodium hoặc potassium của các acid béo và một số chất phụ gia.",
            "ans": true
          },
          {
            "t": "b) Chất giặt rửa có tính năng giống xà phòng.",
            "ans": true
          },
          {
            "t": "c) Chất giặt rửa tự nhiên là hỗn hợp muối sodium hoặc potassium của các acid béo và một số chất phụ gia.",
            "ans": false
          },
          {
            "t": "d) Chất giặt rửa không có tính năng như xà phòng.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng theo định nghĩa xà phòng. (b) Đúng vì đều có cấu tạo gồm đầu ưa nước và đuôi kị nước giúp làm sạch vết bẩn. (c) Sai: đó là định nghĩa của xà phòng, còn chất giặt rửa tự nhiên có sẵn trong thực vật (như saponin trong bồ hòn, bồ kết). (d) Sai."
      },
      {
        "q": "Cấu trúc của một loại triglyceride (X) gồm 1 gốc palmitic acid (C15H31COO-), 1 gốc oleic acid (C17H33COO-, omega-9) và 1 gốc alpha-linolenic acid (C17H29COO-, omega-3).",
        "items": [
          {
            "t": "a) (X) thuộc loại chất béo lỏng vì trong thành phần có các acid béo không no chiếm ưu thế.",
            "ans": true
          },
          {
            "t": "b) Khi để lâu ngoài không khí, (X) bị khử chậm bởi oxygen tạo thành hợp chất có mùi khó chịu.",
            "ans": false
          },
          {
            "t": "c) Khi thủy phân (X) trong môi trường acid thu được sản phẩm có chứa acid béo omega-6 và omega-9.",
            "ans": false
          },
          {
            "t": "d) Thể tích khí hydrogen (ở đkc) cần dùng để chuyển hóa 128,1 g (X) thành bơ nhân tạo là 20,8236 L, biết hiệu suất của quá trình chuyển hóa đạt 80%.",
            "ans": false
          }
        ],
        "exp": "Công thức X: (C15H31COO)(C17H33COO)(C17H29COO)C3H5 -> M(X) = 854. (a) Đúng: có 2 gốc không no (tổng 4 liên kết pi C=C) nên ở trạng thái lỏng. (b) Sai: bị OXI HÓA chậm bởi oxygen không khí (không phải bị khử). (c) Sai: chuỗi cuối cùng nối đôi đầu tiên cách nhóm -CH3 cuối mạch 3 carbon nên là omega-3 (không phải omega-6). (d) Sai: n(X) = 128,1/854 = 0,15 mol. X có 4 liên kết pi C=C nên n(H2 phản ứng) = 0,15 * 4 = 0,6 mol. Với H = 80%, n(H2 cần dùng) = 0,6 / 0,8 = 0,75 mol -> V = 0,75 * 24,79 = 18,5925 L."
      }
    ],
    "part3": [
      {
        "q": "Có bao nhiêu ester có công thức phân tử C4H8O2?",
        "ans": "4",
        "exp": "Gồm 4 đồng phân cấu tạo ester: HCOOCH2CH2CH3, HCOOCH(CH3)2, CH3COOCH2CH3, C2H5COOCH3."
      },
      {
        "q": "Cho phenyl acetate tác dụng vừa đủ với 200 ml dung dịch NaOH 1M, sau phản ứng thu được m gam muối. Xác định giá trị của m?",
        "ans": "19,8",
        "exp": "CH3COOC6H5 + 2NaOH -> CH3COONa + C6H5ONa + H2O. n(NaOH) = 0,2 mol -> n(CH3COONa) = 0,1 mol; n(C6H5ONa) = 0,1 mol. m(muối) = 0,1*82 + 0,1*116 = 19,8 gam."
      },
      {
        "q": "Sodium stearate và sodium oleate là các muối dùng để sản xuất xà phòng. Tổng số nguyên tử carbon trong phân tử sodium stearate là bao nhiêu?",
        "ans": "18",
        "exp": "Sodium stearate có công thức C17H35COONa -> tổng số nguyên tử C = 17 + 1 = 18."
      },
      {
        "q": "Xà phòng hoá hoàn toàn 34,48 gam chất béo cần vừa đủ 0,12 mol KOH. Lấy muối thu được đem sản xuất xà phòng. Khối lượng xà phòng (chứa 80% muối) sản xuất được có giá trị bằng bao nhiêu gam? (làm tròn kết quả đến phần mười)",
        "ans": "46,9",
        "exp": "n(glycerol) = n(KOH)/3 = 0,04 mol. Bảo toàn khối lượng: m(muối) = 34,48 + 0,12*56 - 0,04*92 = 37,52 gam. Khối lượng xà phòng = 37,52 / 0,8 = 46,9 gam."
      },
      {
        "q": "Một loại chất béo có chứa 80% triolein về khối lượng. Xà phòng hóa hoàn toàn 11,05 kg chất béo này trong dung dịch NaOH, đun nóng thu được x bánh xà phòng. Biết rằng trong mỗi bánh xà phòng có khối lượng tịnh là 100 gam, xà phòng chứa 60% sodium oleate về khối lượng. Xác định giá trị của x?",
        "ans": "152",
        "exp": "m(triolein) = 11,05 * 0,8 = 8,84 kg = 8840 g -> n(triolein) = 8840 / 884 = 10 mol. n(C17H33COONa) = 30 mol -> m(muối) = 30 * 304 = 9120 g. Khối lượng xà phòng = 9120 / 0,6 = 15200 g -> số bánh xà phòng x = 15200 / 100 = 152."
      },
      {
        "q": "Dầu gió xanh Thiên Thảo (chai 12 mL) chứa thành phần Methyl salicylate: 2,16g. Methyl salicylate điều chế từ salicylic acid và methanol. Để sản xuất một triệu hộp (mỗi hộp 15 chai dầu) cần tối thiểu m tấn salicylic acid, với hiệu suất cả quá trình là 75%. Tính giá trị của m? (làm tròn kết quả đến phần mười)",
        "ans": "39,2",
        "exp": "Tổng số chai = 1.000.000 * 15 = 15.000.000 chai. Tổng m(methyl salicylate) = 15.000.000 * 2,16 g = 32,4 tấn. HOC6H4COOH (M=138) -> HOC6H4COOCH3 (M=152). m(salicylic acid) = (32,4 * 138 / 152) / 0,75 = 39,22 tấn ≈ 39,2 tấn."
      }
    ]
  },
  "12_2": {
    "part1": [
      {
        "q": "Hợp chất đường chiếm thành phần chủ yếu trong quả nho chín là",
        "opts": [
          "Glucose.",
          "Fructose.",
          "Saccharose.",
          "Tinh bột."
        ],
        "ans": 0,
        "exp": "Glucose có nhiều trong quả chín, đặc biệt là quả nho chín nên còn được gọi là đường nho."
      },
      {
        "q": "Hợp chất nào sau đây chiếm thành phần nhiều nhất trong mật ong?",
        "opts": [
          "glucose.",
          "fructose.",
          "cellulose.",
          "saccharose."
        ],
        "ans": 1,
        "exp": "Mật ong chứa khoảng 40% fructose và 30% glucose, nên fructose chiếm nhiều nhất."
      },
      {
        "q": "Công thức cấu tạo dạng mạch vòng của alpha-glucose là vòng mấy cạnh và nhóm -OH hemiacetal ở C1 nằm ở vị trí nào?",
        "opts": [
          "Vòng 6 cạnh (pyranose), nhóm -OH ở C1 hướng xuống dưới (trans so với nhóm -CH2OH ở C5).",
          "Vòng 6 cạnh (pyranose), nhóm -OH ở C1 hướng lên trên (cis so với nhóm -CH2OH ở C5).",
          "Vòng 5 cạnh (furanose), nhóm -OH ở C1 hướng xuống dưới.",
          "Vòng 5 cạnh (furanose), nhóm -OH ở C1 hướng lên trên."
        ],
        "ans": 0,
        "exp": "Dạng mạch vòng của glucose là vòng 6 cạnh gồm 5 nguyên tử C và 1 nguyên tử O. Dạng alpha có nhóm -OH hemiacetal ở C1 nằm ở phía đối diện (hướng xuống dưới) so với nhóm -CH2OH ở C5."
      },
      {
        "q": "Trong công thức cấu tạo dạng mạch vòng của beta-fructose, nhóm –OH hemiketal là –OH gắn ở carbon số mấy?",
        "opts": [
          "2.",
          "3.",
          "4.",
          "1."
        ],
        "ans": 0,
        "exp": "Fructose mạch hở có nhóm ketone C=O ở vị trí C2, khi đóng vòng tạo nhóm -OH hemiketal tại C2."
      },
      {
        "q": "Chất T có các đặc điểm: (1) thuộc loại monosaccharide; (2) có nhiều trong quả nho chín; (3) tác dụng với nước bromine; (4) có phản ứng tráng gương. Chất T là",
        "opts": [
          "glucose.",
          "saccharose.",
          "fructose.",
          "cellulose."
        ],
        "ans": 0,
        "exp": "Chỉ glucose là monosaccharide làm mất màu nước bromine (fructose không làm mất màu nước bromine)."
      },
      {
        "q": "Trong công nghiệp chế tạo ruột phích người ta thường thực hiện phản ứng nào sau đây?",
        "opts": [
          "Cho formic acid tác dụng với dung dịch AgNO3/NH3.",
          "Cho acetylene tác dụng với dung dịch AgNO3/NH3.",
          "Cho formic aldehyde tác dụng với dung dịch AgNO3/NH3.",
          "Cho glucose tác dụng với dung dịch AgNO3/NH3."
        ],
        "ans": 3,
        "exp": "Trong công nghiệp dùng glucose thực hiện phản ứng tráng bạc để tráng gương, tráng ruột phích vì glucose không độc và dễ sản xuất."
      },
      {
        "q": "Thí nghiệm: Phản ứng của glucose với nước bromine\nBước 1: Cho khoảng 1 mL nước bromine loãng vào ống nghiệm.\nBước 2: Thêm tiếp từ từ 2 mL dung dịch glucose 2%, lắc đều.\nPhát biểu nào sau đây đúng?",
        "opts": [
          "Sản phẩm hữu cơ thu được sau bước 2 là gluconic acid.",
          "Trong thí nghiệm này glucose bị khử bởi dung dịch bromine.",
          "Thí nghiệm trên chứng minh glucose có tính chất của polyalcohol.",
          "Ở bước 2, nếu thay glucose bằng fructose thì hiện tượng xảy ra vẫn tương tự."
        ],
        "ans": 0,
        "exp": "CH2OH[CHOH]4CHO + Br2 + H2O -> CH2OH[CHOH]4COOH (gluconic acid) + 2HBr. Glucose bị oxi hóa (đóng vai trò chất khử) và phản ứng chứng minh nhóm -CHO."
      },
      {
        "q": "Cho các phát biểu sau về ứng dụng và trạng thái tự nhiên của glucose và fructose:\n(a) Cả glucose và fructose đều là chất rắn, dễ tan trong nước, có vị ngọt.\n(b) Glucose có nhiều trong quả chín (nhất là nho chín), fructose có nhiều trong mật ong.\n(c) Dung dịch truyền tĩnh mạch là glucose 5%.\n(d) Glucose và fructose chủ yếu đóng vai trò cung cấp năng lượng cho tế bào.\nSố phát biểu đúng là:",
        "opts": [
          "3.",
          "4.",
          "1.",
          "2."
        ],
        "ans": 1,
        "exp": "Cả 4 phát biểu (a), (b), (c), (d) đều hoàn toàn chính xác."
      },
      {
        "q": "Loại thực phẩm không chứa nhiều saccharose là",
        "opts": [
          "mật mía.",
          "đường kính.",
          "mật ong.",
          "đường phèn."
        ],
        "ans": 2,
        "exp": "Mật ong chứa chủ yếu là fructose và glucose, hàm lượng saccharose rất thấp."
      },
      {
        "q": "Đường X là một loại carbohydrate ở thể rắn, không màu, tan trong nước có vị ngọt và ngọt hơn đường nho nhưng không ngọt hơn đường mật ong. Trong phân tử chứa 1 gốc α-glucose và 1 gốc β-fructose. Vậy X là:",
        "opts": [
          "Glucose.",
          "Maltose.",
          "Saccharose.",
          "Fructose."
        ],
        "ans": 2,
        "exp": "Saccharose là disaccharide được cấu tạo từ 1 đơn vị α-glucose và 1 đơn vị β-fructose liên kết với nhau qua nguyên tử O."
      },
      {
        "q": "Tinh thể chất rắn X không màu, vị ngọt, dễ tan trong nước. X có nhiều trong cây mía, củ cải đường và hoa thốt nốt. Trong công nghiệp, X được chuyển hóa thành chất Y dùng để tráng gương, tráng ruột phích. Tên gọi của X và Y lần lượt là",
        "opts": [
          "glucose và saccharose.",
          "saccharose và maltose.",
          "glucose và fructose.",
          "saccharose và glucose."
        ],
        "ans": 3,
        "exp": "X là saccharose (đường mía), thủy phân saccharose thu được Y là glucose (và fructose) dùng để tráng gương."
      },
      {
        "q": "Thuỷ phân saccharose, thu được hai monosaccharide X và Y. Chất X có nhiều trong quả nho chín nên còn được gọi là đường nho. Phát biểu nào sau đây đúng?",
        "opts": [
          "Y không tan trong nước.",
          "X không có phản ứng tráng bạc.",
          "Y có phân tử khối bằng 342.",
          "X có tính chất của polyalcohol."
        ],
        "ans": 3,
        "exp": "X là glucose, Y là fructose. Glucose có 5 nhóm -OH liền kề nên có tính chất của polyalcohol (hòa tan Cu(OH)2 tạo dung dịch xanh lam)."
      },
      {
        "q": "Cho các phát biểu sau:\n(a) Glucose và maltose đều có nhóm -OH hemiacetal.\n(b) Fructose và saccharose đều hòa tan được Cu(OH)2 trong môi trường kiềm ở điều kiện thường.\n(c) Glucose và fructose đều tham gia phản ứng tráng bạc.\n(d) Glucose, fructose, saccharose đều có phản ứng thủy phân.\n(e) Maltose và saccharose đều là các hợp chất hữu cơ tạp chức.\nSố phát biểu đúng là",
        "opts": [
          "2.",
          "3.",
          "4.",
          "5."
        ],
        "ans": 2,
        "exp": "Các phát biểu đúng là (a), (b), (c), (e) -> 4 phát biểu. (d) sai vì glucose và fructose là monosaccharide nên không bị thủy phân."
      },
      {
        "q": "Tinh bột trong gạo nếp chứa khoảng 98% là",
        "opts": [
          "amylose.",
          "amylopectin.",
          "glycerine.",
          "aniline."
        ],
        "ans": 1,
        "exp": "Gạo nếp dẻo do chứa hàm lượng rất cao amylopectin (khoảng 98%), tỉ lệ amylose chỉ khoảng 2%."
      },
      {
        "q": "Polymer thiên nhiên X được sinh ra trong quá trình quang hợp của cây xanh. Ở nhiệt độ thường, X tạo với dung dịch iodine hợp chất có màu xanh tím. Polymer X là",
        "opts": [
          "tinh bột.",
          "cellulose.",
          "saccharose.",
          "glycogen."
        ],
        "ans": 0,
        "exp": "Tinh bột hấp phụ iodine tạo hợp chất bọc có màu xanh tím đặc trưng."
      },
      {
        "q": "Các gốc beta-glucose trong phân tử cellulose tạo dạng mạch không phân nhánh, liên kết với nhau bởi liên kết",
        "opts": [
          "beta-1,4-glycoside.",
          "beta-1,3-glycoside.",
          "beta-1,6-glycoside.",
          "beta-1,2-glycoside."
        ],
        "ans": 0,
        "exp": "Cellulose gồm các đơn vị beta-glucose liên kết với nhau qua liên kết beta-1,4-glycoside tạo mạch không phân nhánh (kéo dài, không xoắn)."
      },
      {
        "q": "Cho sơ đồ phản ứng: Thuốc súng không khói <- X -> Y -> gluconic acid. X, Y lần lượt là",
        "opts": [
          "cellulose, glucose.",
          "tinh bột, ethanol.",
          "fructose, ethanol.",
          "saccharose, ethanol."
        ],
        "ans": 0,
        "exp": "Cellulose (X) tác dụng với HNO3 đặc/H2SO4 đặc tạo cellulose trinitrate (thuốc súng không khói); thủy phân X tạo glucose (Y); oxi hóa Y bằng Br2 tạo gluconic acid."
      },
      {
        "q": "Cho một số tính chất: có dạng sợi (1); tan trong nước (2); tan trong nước Schweizer (3); phản ứng với nitric acid đặc (xúc tác sulfuric acid đặc) (4); bị oxi hóa bởi thuốc thử Tollens (5); bị thuỷ phân trong dung dịch acid đun nóng (6). Các tính chất của cellulose là:",
        "opts": [
          "(3), (4), (5) và (6).",
          "(1), (3), (4) và (6).",
          "(1), (2), (3) và (4).",
          "(2), (3), (4) và (5)."
        ],
        "ans": 1,
        "exp": "Cellulose không tan trong nước (2 sai) và không có nhóm -CHO tự do nên không tráng bạc với thuốc thử Tollens (5 sai). Đúng là (1), (3), (4), (6)."
      }
    ],
    "part2": [
      {
        "q": "Tiến hành thí nghiệm theo các bước sau:\n- Bước 1: Cho 5 giọt dung dịch CuSO4 5% vào ống nghiệm.\n- Bước 2: Thêm 1 ml dung dịch NaOH 10% vào ống nghiệm, lắc đều gạn phần dung dịch, giữ lại kết tủa.\n- Bước 3: Thêm tiếp 2 ml dung dịch glucose 1% vào ống nghiệm, lắc đều.",
        "items": [
          {
            "t": "a) Sau bước 3, kết tủa đã bị hòa tan, thu được dung dịch màu xanh lam.",
            "ans": true
          },
          {
            "t": "b) Nếu thay dung dịch NaOH ở bước 2 bằng dung dịch KOH thì hiện tượng vẫn tương tự.",
            "ans": true
          },
          {
            "t": "c) Thí nghiệm trên chứng minh glucose có tính chất của aldehyde.",
            "ans": false
          },
          {
            "t": "d) Ở bước 3, nếu thay glucose bằng fructose thì hiện tượng vẫn xảy ra tương tự.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: tạo phức đồng-glucose màu xanh lam. (b) Đúng: đều tạo kết tủa Cu(OH)2 ở bước 2. (c) Sai: phản ứng ở nhiệt độ thường chứng minh tính chất polyalcohol (nhiều nhóm -OH liền kề). (d) Đúng: fructose cũng có nhiều nhóm -OH liền kề."
      },
      {
        "q": "Xét cấu tạo của phân tử saccharose.",
        "items": [
          {
            "t": "a) Mỗi phân tử saccharose gồm 1 đơn vị α-glucose và 1 đơn vị β-fructose.",
            "ans": true
          },
          {
            "t": "b) Trong saccharose, nguyên tử C số 1 của đơn vị α-glucose liên kết với nguyên tử C số 2 của đơn vị β-fructose qua nguyên tử oxygen.",
            "ans": true
          },
          {
            "t": "c) Saccharose có cả cấu tạo dạng mạch hở và dạng mạch vòng.",
            "ans": false
          },
          {
            "t": "d) Phân tử saccharose không có nhóm -OH hemiacetal.",
            "ans": true
          }
        ],
        "exp": "(a), (b) Đúng: liên kết α-1,2-glycoside. (c) Sai: saccharose chỉ tồn tại ở dạng mạch vòng, không mở vòng được trong dung dịch. (d) Đúng: do cả C1 của glucose và C2 của fructose đều đã tham gia tạo liên kết glycoside."
      },
      {
        "q": "Khi nấu rượu hoặc làm bánh mì từ bột bánh mì có chứa men (một loại nấm) và đường. Enzyme trong nấm men xúc tác cho quá trình lên men sinh ra ethanol và khí carbon dioxide:\n(C6H10O5)n -> nC6H12O6 -> 2nC2H5OH + 2nCO2",
        "items": [
          {
            "t": "a) Quá trình lên men trên là quá trình thu nhiệt.",
            "ans": false
          },
          {
            "t": "b) Ethanol được tách ra khỏi hỗn hợp cuối cùng bằng phương pháp chiết.",
            "ans": false
          },
          {
            "t": "c) Khí carbon dioxide làm cho bột bánh mì nở ra và “dậy lên”.",
            "ans": true
          },
          {
            "t": "d) Để điều chế 1 lít ethanol 46° cần 1,5 kg bột bánh mì trên (chứa 75% tinh bột, còn lại là tạp chất trơ). Biết hiệu suất của cả quá trình là 80% và khối lượng riêng của ethyl alcohol nguyên chất là 0,8 g/mL.",
            "ans": false
          }
        ],
        "exp": "(a) Sai: lên men rượu là quá trình tỏa nhiệt. (b) Sai: tách ethanol khỏi nước bằng phương pháp chưng cất (do ethanol tan vô hạn trong nước). (c) Đúng: bọt khí CO2 thoát ra làm bánh mì nở xốp. (d) Sai: m(C2H5OH) = 1000 * 0,46 * 0,8 = 368 g (8 mol) -> n(mắt xích tinh bột) = 4 mol -> m(tinh bột thực tế) = (4 * 162) / 0,8 = 810 g -> m(bột) = 810 / 0,75 = 1080 g = 1,08 kg."
      },
      {
        "q": "Cellulose trinitrate dùng làm thuốc súng không khói được tạo thành từ phản ứng của cellulose với dung dịch nitric acid đặc khi có mặt dung dịch sulfuric acid đặc:\n- Bước 1: Cho lần lượt 4 ml HNO3, 8 ml H2SO4 đặc vào cốc thủy tinh, lắc đều và làm lạnh.\n- Bước 2: Thêm tiếp vào cốc một nhúm bông. Đặt cốc chứa hỗn hợp phản ứng vào nồi nước nóng (khoảng 60-70°C) khuấy nhẹ trong 5 phút.\n- Bước 3: Lọc lấy chất rắn rửa sạch bằng nước, ép khô bằng giấy lọc sau đó sấy khô (tránh lửa).",
        "items": [
          {
            "t": "a) Sau bước 3, sản phẩm thu được có màu vàng.",
            "ans": true
          },
          {
            "t": "b) Có thể thay thế nhúm bông bằng hồ tinh bột.",
            "ans": false
          },
          {
            "t": "c) Sau bước 3, lấy sản phẩm đem đi đốt, sản phẩm cháy nhanh, không khói, không tàn.",
            "ans": true
          },
          {
            "t": "d) Thí nghiệm trên chứng minh trong phân tử cellulose có nhiều nhóm -OH tự do.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: cellulose trinitrate có màu vàng nhạt. (b) Sai: hồ tinh bột chứa nhiều nước làm loãng acid và bị thủy phân. (c) Đúng: tính chất đặc trưng của thuốc súng không khói. (d) Đúng: mỗi mắt xích C6H7O2(OH)3 có 3 nhóm -OH tự do tham gia phản ứng ester hóa với HNO3."
      }
    ],
    "part3": [
      {
        "q": "Thực hiện các thí nghiệm sau:\n(a) Cho fructose tác dụng với dung dịch Cu(OH)2/KOH, đun nóng.\n(b) Cho glucose vào dung dịch nước bromine.\n(c) Cho glycerol tác dụng với kim loại Na.\n(d) Cho glucose tác dụng với dung dịch AgNO3 trong NH3 dư, đun nóng.\n(e) Cho glucose tác dụng với Cu(OH)2 ở điều kiện thường.\nSố thí nghiệm xảy ra phản ứng oxi hóa - khử là bao nhiêu?",
        "ans": "4",
        "exp": "Gồm 4 thí nghiệm: (a) tạo Cu2O đỏ gạch; (b) tạo gluconic acid và HBr; (c) Na giải phóng H2; (d) tạo Ag. Chỉ (e) là phản ứng tạo phức chất (không thay đổi số oxi hóa)."
      },
      {
        "q": "Polymer thiên nhiên X được sinh ra trong quá trình quang hợp của cây xanh. Ở nhiệt độ thường, X tạo với dung dịch iodine hợp chất có màu xanh tím. Số nguyên tử O trong mỗi đơn vị cấu tạo nên polymer X là bao nhiêu?",
        "ans": "5",
        "exp": "X là tinh bột, công thức (C6H10O5)n. Mỗi đơn vị (mắt xích) C6H10O5 có 5 nguyên tử oxygen."
      },
      {
        "q": "Tiến hành sản xuất 1 triệu chai rượu vang 13,8° dung tích 750 mL bằng phương pháp lên men rượu với nguyên liệu là m tấn quả nho tươi (chứa 15% glucose về khối lượng). Biết khối lượng riêng của ethyl alcohol là 0,8 g/ml. Giả thiết trong thành phần quả nho tươi chỉ có glucose bị lên men rượu; hiệu suất toàn bộ quá trình sản xuất là 60%. Giá trị của m là bao nhiêu?",
        "ans": "1800",
        "exp": "V(C2H5OH) = 1.000.000 * 750 * 0,138 = 103.500.000 mL -> m(C2H5OH) = 103.500.000 * 0,8 = 82,8 tấn (1,8 triệu mol). n(glucose thực tế) = (1,8 / 2) / 0,6 = 1,5 triệu mol -> m(glucose) = 1,5 * 180 = 270 tấn -> m(nho) = 270 / 0,15 = 1800 tấn."
      },
      {
        "q": "Để tráng một số lượng gương soi có diện tích bề mặt 0,35 m2 với độ dày 0,1 μm, người ta tiến hành thủy phân hoàn toàn 39,44 gam saccharose trong môi trường acid thu được dung dịch Y gồm glucose và fructose. Sau đó đun nóng dung dịch Y với một lượng dung dịch silver nitrate trong ammonia. Biết khối lượng riêng của bạc là 10,49 g/cm3, hiệu suất của cả quá trình là 80%. Tính số gương soi tối đa có thể sản xuất được.",
        "ans": "108",
        "exp": "n(saccharose) = 39,44 / 342 ≈ 0,11532 mol -> n(Ag) = 4 * 0,11532 * 0,8 = 0,369 mol -> m(Ag) = 39,855 g. Thể tích bạc trên 1 gương = (0,35 * 10^4 cm2) * (0,1 * 10^-4 cm) = 0,035 cm3 -> m(Ag/1 gương) = 0,035 * 10,49 = 0,36715 g. Số gương = 39,855 / 0,36715 ≈ 108,55 -> tối đa 108 tấm."
      },
      {
        "q": "Thủy phân hoàn toàn 3,42 gam saccharose trong môi trường acid, thu được dung dịch X. Cho toàn bộ dung dịch X phản ứng hết với lượng dư dung dịch AgNO3 trong NH3, đun nóng, thu được m gam Ag. Biết hiệu suất của từng quá trình là 80%. Giá trị của m là bao nhiêu? (làm tròn đến phần mười)",
        "ans": "2,8",
        "exp": "n(saccharose) = 3,42 / 342 = 0,01 mol. Hiệu suất từng quá trình là 80% nên n(Ag) = 0,01 * 0,8 * 4 * 0,8 = 0,0256 mol -> m(Ag) = 0,0256 * 108 = 2,7648 g ≈ 2,8 g."
      },
      {
        "q": "Cellulose trinitrate (thuốc súng không khói) được điều chế từ cellulose và nitric acid đặc có xúc tác sulfuric acid đặc, nóng. Từ 8,10 tấn cellulose người ta sản xuất được m tấn cellulose trinitrate (biết hiệu suất phản ứng là 90%). Tìm giá trị của m? (làm tròn đến phần mười)",
        "ans": "13,4",
        "exp": "[C6H7O2(OH)3]n (M=162n) -> [C6H7O2(ONO2)3]n (M=297n). m(sản phẩm) = (8,10 * 297 / 162) * 0,9 = 13,365 tấn ≈ 13,4 tấn."
      }
    ]
  },
  "12_3": {
    "part1": [
      {
        "q": "Chất nào sau đây thuộc loại amine bậc ba?",
        "opts": [
          "C2H5-NH2.",
          "(CH3)3N.",
          "CH3-NH-CH3.",
          "CH3-NH2."
        ],
        "ans": 1,
        "exp": "Bậc amine bằng số gốc hydrocarbon liên kết trực tiếp với nguyên tử N. (CH3)3N có 3 gốc methyl liên kết với N nên là amine bậc 3."
      },
      {
        "q": "Hợp chất CH3NHCH2CH3 có tên đúng là:",
        "opts": [
          "Dimethylmethanamine.",
          "Dimethylamine.",
          "Ethylmethylamine.",
          "N-methylmethanamine."
        ],
        "ans": 2,
        "exp": "Theo danh pháp gốc - chức, gọi tên các gốc hydrocarbon theo thứ tự chữ cái (ethyl trước methyl) + amine -> ethylmethylamine (tên thay thế là N-methylethanamine)."
      },
      {
        "q": "Các chất: CH3NH2, NH3, C6H5OH (phenol), C6H5NH2 (aniline) được kí hiệu ngẫu nhiên là E, T, G, Q. Một số tính chất được ghi trong bảng sau:\n- Chất E: t°s = 182°C, pH (0,1M) = 8,8\n- Chất T: t°s = -33,4°C, pH (0,1M) = 11,1\n- Chất G: t°s = -6,5°C, pH (0,1M) = 11,8\n- Chất Q: t°s = 184°C, pH (0,1M) = 5,4\nNhận xét nào sau đây đúng?",
        "opts": [
          "Q là C6H5NH2.",
          "T là C6H5OH.",
          "G là CH3NH2.",
          "E là NH3."
        ],
        "ans": 2,
        "exp": "Q có pH = 5,4 (< 7, tính acid yếu) và t°s = 184°C là C6H5OH; E có t°s = 182°C, pH = 8,8 (base rất yếu) là C6H5NH2; lực base CH3NH2 > NH3 nên G (pH = 11,8) là CH3NH2 và T (pH = 11,1) là NH3."
      },
      {
        "q": "Biết rằng mùi tanh của cá (đặc biệt cá mè) là hỗn hợp các amine (nhiều nhất là trimethylamine) và một số chất khác. Để khử mùi tanh của cá trước khi nấu ta có thể dùng dung dịch nào sau đây?",
        "opts": [
          "Giấm ăn.",
          "Soda.",
          "Nước vôi trong.",
          "Xút."
        ],
        "ans": 0,
        "exp": "Các amine có tính base nên dùng acid yếu trong giấm ăn (acetic acid) hoặc chanh (citric acid) để trung hòa tạo muối không bay hơi, khử mùi tanh."
      },
      {
        "q": "Một amine có trong cây thuốc lá rất độc, nó là tác nhân chính gây ra bệnh viêm phổi, ho lao. Amine đó là",
        "opts": [
          "Aniline.",
          "Trimethylamine.",
          "Benzylamine.",
          "Nicotine."
        ],
        "ans": 3,
        "exp": "Nicotine là amine dị vòng rất độc có trong lá cây thuốc lá."
      },
      {
        "q": "Ở điều kiện thường, amine X là chất lỏng, dễ bị oxi hóa khi để ngoài không khí. Dung dịch X không làm đổi màu quỳ tím nhưng tác dụng với nước bromine tạo kết tủa trắng. Amine nào sau đây thỏa mãn tính chất của X?",
        "opts": [
          "Aniline.",
          "Benzylamine.",
          "Methylamine.",
          "Dimethylamine."
        ],
        "ans": 0,
        "exp": "Aniline (C6H5NH2) là chất lỏng không màu, để lâu ngoài không khí bị oxi hóa chuyển màu nâu đen, không làm đổi màu quỳ tím và tạo kết tủa trắng 2,4,6-tribromoaniline với nước bromine."
      },
      {
        "q": "Nguyên nhân gây nên tính base của amine là",
        "opts": [
          "do nguyên tử N còn cặp electron tự do nên phân tử amine có thể nhận proton.",
          "do nguyên tử N có độ âm điện lớn nên cặp electron chung của nguyên tử N và H bị hút về phía N.",
          "do amine tan nhiều trong nước.",
          "do phân tử amine bị phân cực mạnh."
        ],
        "ans": 0,
        "exp": "Tương tự ammonia, nguyên tử nitrogen trong phân tử amine còn một cặp electron hóa trị riêng nên có khả năng nhận proton (H+)."
      },
      {
        "q": "Amine nào sau đây ở trạng thái lỏng ở nhiệt độ phòng?",
        "opts": [
          "Methylamine.",
          "Dimethylamine.",
          "Ethylamine.",
          "Aniline."
        ],
        "ans": 3,
        "exp": "Methylamine, dimethylamine, trimethylamine và ethylamine là chất khí ở điều kiện thường; aniline là chất lỏng."
      },
      {
        "q": "Amino acid là hợp chất hữu cơ",
        "opts": [
          "tạp chức, trong phân tử chứa nhóm carboxyl và nhóm amino.",
          "đa chức, trong phân tử chỉ chứa nhóm amino.",
          "đa chức, trong phân tử chỉ chứa nhóm carboxyl.",
          "tạp chức, trong phân tử chỉ chứa nitrogen hoặc carbon."
        ],
        "ans": 0,
        "exp": "Amino acid là hợp chất hữu cơ tạp chức, phân tử chứa đồng thời nhóm amino (-NH2) và nhóm carboxyl (-COOH)."
      },
      {
        "q": "Công thức của glycine là",
        "opts": [
          "C2H5NH2.",
          "H2NCH2COOH.",
          "H2NCH(CH3)COOH.",
          "CH3NH2."
        ],
        "ans": 1,
        "exp": "Glycine (aminoacetic acid) có công thức H2N-CH2-COOH (M = 75)."
      },
      {
        "q": "Cho tetrapeptide X: Gly-Ala-Glu-Val. Amino acid đầu N là",
        "opts": [
          "Val.",
          "Gly.",
          "Ala.",
          "Glu."
        ],
        "ans": 1,
        "exp": "Theo quy ước viết mạch peptide từ trái sang phải, đầu bên trái là amino acid đầu N (còn nhóm -NH2 tự do), tức là Gly."
      },
      {
        "q": "Chất phản ứng được với các dung dịch: NaOH, HCl là",
        "opts": [
          "C2H6.",
          "H2N-CH2-COOH.",
          "CH3COOH.",
          "C2H5OH."
        ],
        "ans": 1,
        "exp": "H2N-CH2-COOH có tính lưỡng tính nên phản ứng được với cả acid mạnh (HCl) và base mạnh (NaOH)."
      },
      {
        "q": "Thuốc thử được dùng để phân biệt Gly-Ala-Gly với Gly-Ala là",
        "opts": [
          "dung dịch NaOH.",
          "dung dịch NaCl.",
          "Cu(OH)2/OH-.",
          "quỳ tím."
        ],
        "ans": 2,
        "exp": "Gly-Ala-Gly là tripeptide (có 2 liên kết peptide) nên có phản ứng màu biuret với Cu(OH)2/OH- tạo phức màu tím đặc trưng, còn dipeptide Gly-Ala không có phản ứng này."
      },
      {
        "q": "Thực hiện thí nghiệm: Lấy khoảng 2-3 giọt dung dịch CuSO4 và 1 mL dung dịch NaOH vào ống nghiệm, sau đó thêm tiếp khoảng 2 mL dung dịch lòng trắng trứng và lắc đều thu được dung dịch màu tím. Có thể thay lòng trắng trứng bằng dung dịch chất nào sau đây thì hiện tượng xảy ra tương tự?",
        "opts": [
          "Gly-Gly-Ala.",
          "Gly-Gly.",
          "Alanine.",
          "Gly-Ala."
        ],
        "ans": 0,
        "exp": "Phản ứng màu biuret xảy ra với peptide có từ 2 liên kết peptide trở lên (tripeptide trở lên) và protein. Gly-Gly-Ala là tripeptide nên cho màu tím tương tự."
      },
      {
        "q": "Phát biểu nào sau đây sai?",
        "opts": [
          "Dung dịch glutamic acid làm quỳ tím chuyển màu hồng.",
          "Dùng giấm ăn hoặc chanh khử được mùi tanh của cá do amine gây ra.",
          "Các peptide đều tác dụng với Cu(OH)2 cho hợp chất màu tím đặc trưng.",
          "Phân tử Gly-Ala-Val có ba nguyên tử nitrogen."
        ],
        "ans": 2,
        "exp": "C sai vì các dipeptide (chỉ có 1 liên kết peptide) không có phản ứng màu biuret với Cu(OH)2."
      },
      {
        "q": "Cho dung dịch chứa amino acid X tồn tại ở dạng ion lưỡng cực R-CH(NH3+)-COO-. Đặt dung dịch này trong một điện trường. Khi đó",
        "opts": [
          "chất X sẽ di chuyển về phía cực âm của điện trường.",
          "chất X sẽ di chuyển về phía cực dương của điện trường.",
          "chất X không di chuyển dưới tác dụng của điện trường.",
          "chất X chuyển hoàn toàn về dạng H2NCH(R)COOH."
        ],
        "ans": 2,
        "exp": "Ở dạng ion lưỡng cực, tổng điện tích của phân tử bằng 0 (trung hòa về điện) nên chất X hầu như không di chuyển về cực nào trong điện trường."
      },
      {
        "q": "Thủy phân đến cùng protein ta thu được các chất nào?",
        "opts": [
          "Các chuỗi polypeptide.",
          "Một α-amino acid duy nhất.",
          "Các α-amino acid.",
          "Hỗn hợp các amino acid bất kì."
        ],
        "ans": 2,
        "exp": "Protein được cấu tạo từ các đơn vị α-amino acid nên thủy phân hoàn toàn protein thu được hỗn hợp các α-amino acid."
      },
      {
        "q": "Protein là cơ sở tạo nên sự sống vì có trong thành phần chính của nhân tế bào và nguyên sinh chất. Trong phân tử protein, các gốc α-amino acid được gắn với nhau bằng liên kết",
        "opts": [
          "glycoside.",
          "peptide.",
          "ester.",
          "hydrogen."
        ],
        "ans": 1,
        "exp": "Các đơn vị α-amino acid liên kết với nhau bằng liên kết peptide (-CO-NH-)."
      }
    ],
    "part2": [
      {
        "q": "Amine là dẫn xuất của ammonia, trong đó nguyên tử hydrogen trong phân tử ammonia được thay thế bằng gốc hydrocarbon.",
        "items": [
          {
            "t": "a) Amine bậc 1 chứa 1 gốc hydrocarbon liên kết trực tiếp với nguyên tử nitrogen.",
            "ans": true
          },
          {
            "t": "b) Công thức chung của amine no, đơn chức, mạch hở, bậc 1 là CnH2n+1NH2 (n >= 1).",
            "ans": true
          },
          {
            "t": "c) CH3CH2NHCH3, CH3CH2CH2NH2 đều là alkylamine đơn chức, bậc 1.",
            "ans": false
          },
          {
            "t": "d) Phenylamine (C6H5NH2) là một amine bậc một.",
            "ans": true
          }
        ],
        "exp": "(a), (b), (d) Đúng. (c) Sai: CH3CH2NHCH3 có 2 gốc hydrocarbon gắn với N nên là amine bậc 2."
      },
      {
        "q": "Valine là một amino acid thiết yếu tham gia vào nhiều chức năng của cơ thể, thúc đẩy quá trình phát triển cơ và phục hồi mô.",
        "items": [
          {
            "t": "a) Valine có công thức phân tử là C5H11NO2.",
            "ans": true
          },
          {
            "t": "b) Valine có 2 nhóm –NH2 và 1 nhóm –COOH.",
            "ans": false
          },
          {
            "t": "c) Valine có phân tử khối là 118 amu.",
            "ans": false
          },
          {
            "t": "d) Dung dịch valine không làm đổi màu quỳ tím.",
            "ans": true
          }
        ],
        "exp": "Valine có công thức CH3-CH(CH3)-CH(NH2)-COOH (C5H11NO2). (a) Đúng. (b) Sai: có 1 nhóm -NH2 và 1 nhóm -COOH. (c) Sai: phân tử khối của valine là 117 amu. (d) Đúng: số nhóm -NH2 bằng số nhóm -COOH nên pH ≈ 7, không đổi màu quỳ tím."
      },
      {
        "q": "Peptide là những hợp chất hữu cơ được cấu tạo từ các đơn vị α-amino acid liên kết với nhau qua liên kết peptide. Peptide tham gia phản ứng thủy phân và phản ứng màu biuret.",
        "items": [
          {
            "t": "a) Tripeptide Gly-Ala-Gly có phản ứng màu biuret với Cu(OH)2/OH-.",
            "ans": true
          },
          {
            "t": "b) Tất cả các peptide đều có khả năng tham gia phản ứng thủy phân.",
            "ans": true
          },
          {
            "t": "c) Trong phân tử dipeptide mạch hở có hai liên kết peptide.",
            "ans": false
          },
          {
            "t": "d) Các hợp chất peptide kém bền trong môi trường base nhưng bền trong môi trường acid.",
            "ans": false
          }
        ],
        "exp": "(a), (b) Đúng. (c) Sai: dipeptide tạo bởi 2 gốc α-amino acid nên chỉ có 1 liên kết peptide. (d) Sai: peptide bị thủy phân trong cả môi trường acid và môi trường base."
      },
      {
        "q": "Cho các phát biểu sau về tính chất của protein và vai trò enzyme:",
        "items": [
          {
            "t": "a) Khi cho giấm vào sữa đậu nành thì sữa đậu nành bị vón cục là do phản ứng đông tụ protein.",
            "ans": true
          },
          {
            "t": "b) Đốt cháy một mẫu lòng trắng trứng thấy xuất hiện mùi khét như mùi tóc cháy.",
            "ans": true
          },
          {
            "t": "c) Quá trình lên men rượu nhờ xúc tác enzyme amylase.",
            "ans": false
          },
          {
            "t": "d) Enzyme là chất xúc tác bền, không bị ảnh hưởng bởi nhiệt độ hoặc các chất acid, base.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng: acid làm đông tụ protein. (b) Đúng: protein khi cháy có mùi khét đặc trưng của sừng/tóc cháy. (c) Sai: enzyme amylase xúc tác thủy phân tinh bột thành đường; lên men đường thành rượu nhờ enzyme zymase. (d) Sai: bản chất hầu hết enzyme là protein nên rất nhạy cảm với nhiệt độ và môi trường acid/base."
      }
    ],
    "part3": [
      {
        "q": "Số đồng phân amine ứng với công thức phân tử C4H11N là bao nhiêu?",
        "ans": "8",
        "exp": "Gồm 4 amine bậc 1 (butan-1-amine, butan-2-amine, 2-methylpropan-1-amine, 2-methylpropan-2-amine), 3 amine bậc 2 (methylpropylamine, isopropylmethylamine, diethylamine) và 1 amine bậc 3 (ethyldimethylamine) -> tổng 8 đồng phân."
      },
      {
        "q": "Từ glycine và alanine có thể tạo ra tối đa mấy chất dipeptide?",
        "ans": "4",
        "exp": "Gồm 4 dipeptide: Gly-Gly, Ala-Ala, Gly-Ala, Ala-Gly."
      },
      {
        "q": "Cho các chất sau: methylamine; aniline; alanine; glycine; lysine. Có bao nhiêu chất có khả năng làm xanh giấy quỳ tím?",
        "ans": "2",
        "exp": "Gồm 2 chất: methylamine (CH3NH2) và lysine (có 2 nhóm -NH2 và 1 nhóm -COOH). Aniline không đổi màu quỳ; glycine và alanine trung tính."
      },
      {
        "q": "Cho 15 gam hỗn hợp gồm 3 amine đơn chức tác dụng vừa đủ với V ml dung dịch HCl 1,5M thì thu được 25,95 gam hỗn hợp muối. Giá trị của V (ml) là bao nhiêu?",
        "ans": "200",
        "exp": "Bảo toàn khối lượng: m(HCl) = 25,95 - 15 = 10,95 g -> n(HCl) = 10,95 / 36,5 = 0,3 mol -> V = 0,3 / 1,5 = 0,2 L = 200 mL."
      },
      {
        "q": "Hỗn hợp X gồm glycine, alanine và glutamic acid (trong đó nguyên tố oxygen chiếm 41,2% về khối lượng). Cho m gam X tác dụng với dung dịch NaOH dư, thu được 20,532 gam muối. Giá trị của m là:",
        "ans": "16",
        "exp": "Các amino acid trong X đều có 1 nhóm -NH2 và dạng R(NH2)(COOH)k nên mỗi nhóm -COOH chứa 2 nguyên tử O. n(O) = (0,412 * m) / 16 => n(-COOH) = n(NaOH) = n(H2O) = n(O) / 2 = (0,412 * m) / 32. Bảo toàn khối lượng: m + 40 * (0,412m/32) - 18 * (0,412m/32) = 20,532 => 1,28325 * m = 20,532 => m = 16 gam."
      },
      {
        "q": "Thuỷ phân 1700 gam protein X thu được 425 gam alanine. Nếu phân tử khối trung bình của X là 89000 amu thì số mắt xích trung bình alanine có trong phân tử X là bao nhiêu?",
        "ans": "250",
        "exp": "Khối lượng alanine chiếm tỉ lệ 425 / 1700 = 25% khối lượng protein X. Khối lượng alanine trong 1 mol X = 89000 * 0,25 = 22250 g -> số mắt xích alanine = 22250 / 89 = 250."
      }
    ]
  },
  "12_4": {
    "part1": [
      {
        "q": "Phát biểu nào sau đây đúng?",
        "opts": [
          "Polymer là hợp chất do nhiều phân tử monomer hợp thành.",
          "Polymer là hợp chất có phân tử khối lớn.",
          "Polymer là những hợp chất có phân tử khối lớn do nhiều đơn vị nhỏ (gọi là mắt xích) liên kết với nhau tạo nên.",
          "Các polymer đều được tổng hợp bằng phản ứng trùng hợp."
        ],
        "ans": 2,
        "exp": "Theo định nghĩa chuẩn trong SGK Hóa học 12: Polymer là những hợp chất có phân tử khối lớn do nhiều đơn vị nhỏ (gọi là mắt xích) liên kết với nhau tạo nên."
      },
      {
        "q": "Monomer được dùng để điều chế polyethylene là",
        "opts": [
          "CH2=CH-CH3.",
          "CH2=CH2.",
          "CH≡CH.",
          "CH2=CH-CH=CH2."
        ],
        "ans": 1,
        "exp": "Trùng hợp ethylene (CH2=CH2) thu được polyethylene (PE)."
      },
      {
        "q": "Số mắt xích cấu trúc lặp lại trong phân tử polymer được gọi là",
        "opts": [
          "Số monomer.",
          "Hệ số polymer hóa.",
          "Bản chất polymer.",
          "Số liên kết cộng hóa trị."
        ],
        "ans": 1,
        "exp": "Giá trị n trong công thức polymer được gọi là hệ số polymer hóa (hoặc độ polymer hóa)."
      },
      {
        "q": "Tơ nylon-6 phổ biến trong sản xuất lốp xe, dù, quần áo, tất... Công thức của tơ nylon-6 là",
        "opts": [
          "-(-NH[CH2]5CO-)n-.",
          "-(-CH2CH=CHCH2-)n-.",
          "-(-NH[CH2]2CO-)n-.",
          "-(-NH[CH2]6NHCO[CH2]4CO-)n-."
        ],
        "ans": 0,
        "exp": "Tơ nylon-6 (capron) được tổng hợp từ 6-aminohexanoic acid hoặc caprolactam, mắt xích có 6 nguyên tử C: -(-NH[CH2]5CO-)n-."
      },
      {
        "q": "Tơ nylon-6,6 có tính dai, mềm, óng mượt, ít thấm nước, giặt mau khô. Polymer tạo thành tơ nylon-6,6 có tên là",
        "opts": [
          "Polyacrylonitrile.",
          "Poly(ethylene terephthalate).",
          "Poly(hexamethylene adipamide).",
          "Cellulose triacetate."
        ],
        "ans": 2,
        "exp": "Tơ nylon-6,6 được điều chế từ hexamethylenediamine và adipic acid nên có tên là poly(hexamethylene adipamide)."
      },
      {
        "q": "Trong các nhận xét dưới đây, nhận xét nào không đúng?",
        "opts": [
          "Các polymer đều bền vững dưới tác dụng của acid, base.",
          "Đa số polymer khó hoà tan trong các dung môi thông thường.",
          "Các polymer không có nhiệt độ nóng chảy xác định.",
          "Các polymer không bay hơi."
        ],
        "ans": 0,
        "exp": "Nhiều polymer bị thủy phân cắt mạch dưới tác dụng của acid hoặc base như tinh bột, cellulose, protein, tơ polyamide (nylon-6, nylon-6,6), tơ polyester (lapsan)..."
      },
      {
        "q": "Quá trình kết hợp nhiều phân tử nhỏ giống nhau hay tương tự nhau tạo thành phân tử có phân tử khối lớn (polymer) được gọi là phản ứng",
        "opts": [
          "Trùng hợp.",
          "Peptide hóa.",
          "Tổng hợp.",
          "Trùng ngưng."
        ],
        "ans": 0,
        "exp": "Đây là định nghĩa của phản ứng trùng hợp."
      },
      {
        "q": "Điều kiện của monomer để tham gia phản ứng trùng hợp là phân tử phải có",
        "opts": [
          "Chỉ có liên kết đôi.",
          "Chỉ có vòng không bền.",
          "Hai nhóm chức khác nhau.",
          "Liên kết bội (như C=C) hoặc vòng kém bền."
        ],
        "ans": 3,
        "exp": "Monomer tham gia phản ứng trùng hợp phải có liên kết bội (liên kết đôi, ba) hoặc vòng kém bền (như caprolactam)."
      },
      {
        "q": "Quá trình kết hợp nhiều phân tử nhỏ (monomer) thành phân tử lớn (polymer) đồng thời giải phóng những phân tử nhỏ khác (thường là nước) được gọi là phản ứng",
        "opts": [
          "Trùng ngưng.",
          "Nhiệt phân.",
          "Trùng hợp.",
          "Trao đổi."
        ],
        "ans": 0,
        "exp": "Phản ứng trùng ngưng kết hợp các monomer có ít nhất 2 nhóm chức có khả năng phản ứng và giải phóng phân tử nhỏ (thường là H2O)."
      },
      {
        "q": "Có một số hợp chất sau: (1) ethylene, (2) vinyl chloride, (3) adipic acid, (4) phenol, (5) acrylonitrile, (6) buta-1,3-diene. Những chất nào có thể tham gia phản ứng trùng hợp?",
        "opts": [
          "(1), (2), (5), (6).",
          "(1), (2), (3), (4).",
          "(1), (4), (5), (6).",
          "(2), (3), (4), (5)."
        ],
        "ans": 0,
        "exp": "Ethylene (CH2=CH2), vinyl chloride (CH2=CHCl), acrylonitrile (CH2=CH-CN) và buta-1,3-diene (CH2=CH-CH=CH2) đều có nối đôi C=C nên tham gia phản ứng trùng hợp."
      },
      {
        "q": "Polymer dùng làm ống dẫn nước, đồ giả da, vải che mưa là:",
        "opts": [
          "PVA.",
          "PP.",
          "PVC.",
          "PS."
        ],
        "ans": 2,
        "exp": "Poly(vinyl chloride) (PVC) có tính cách điện tốt, bền với acid, dùng làm ống dẫn nước, vỏ bọc dây điện, giả da, áo mưa..."
      },
      {
        "q": "Để phân biệt da thật và da giả làm bằng PVC, người ta thường dùng phương pháp đơn giản là:",
        "opts": [
          "Đốt thử.",
          "Thuỷ phân.",
          "Ngửi.",
          "Cắt."
        ],
        "ans": 0,
        "exp": "Đốt thử: da thật (bản chất protein) cháy có mùi khét như tóc cháy; da giả PVC cháy tạo khói đen và có mùi khét hắc của nhựa/khí HCl."
      },
      {
        "q": "Sợi bông là nguyên liệu chủ yếu trong công nghiệp dệt với các đặc tính tự nhiên như cách nhiệt, mềm mại, co giãn, thoáng khí. Thành phần chủ yếu của sợi bông là",
        "opts": [
          "Protein.",
          "Cellulose.",
          "Polyisoprene.",
          "Polyacrylonitrile."
        ],
        "ans": 1,
        "exp": "Sợi bông (quả bông) chứa tới 95 - 98% cellulose."
      },
      {
        "q": "Con tằm sau khi nhả tơ tạo thành kén tằm được sử dụng để dệt thành những tấm tơ lụa có giá trị kinh tế cao, đẹp và mềm mại. Tơ tằm thuộc loại tơ nào?",
        "opts": [
          "Tơ thiên nhiên.",
          "Tơ tổng hợp.",
          "Tơ bán tổng hợp (tơ nhân tạo).",
          "Tơ hóa học."
        ],
        "ans": 0,
        "exp": "Tơ tằm có sẵn trong tự nhiên (do con tằm tạo ra) nên thuộc loại tơ thiên nhiên."
      },
      {
        "q": "Trong bảng kí hiệu nhựa tái chế (1: PET, 2: HDPE, 3: PVC, 4: LDPE, 5: PP, 6: PS), polymer có kí hiệu số 5 (PP - Polypropylene) được điều chế bằng phản ứng trùng hợp monomer nào dưới đây?",
        "opts": [
          "CH2=CH2.",
          "CH2=CH–CH3.",
          "CH2=CH–C6H5.",
          "CH2=CH–Cl."
        ],
        "ans": 1,
        "exp": "PP (polypropylene) được điều chế từ phản ứng trùng hợp propylene (CH2=CH-CH3)."
      },
      {
        "q": "Cho các polymer: (1) Polyethylene, (2) Poly(methyl methacrylate), (3) Polybuta-1,3-diene, (4) Polystyrene, (5) Poly(vinyl acetate) và (6) tơ Nylon-6,6. Trong các polymer trên, các polymer có thể bị thuỷ phân trong dung dịch acid và dung dịch kiềm là:",
        "opts": [
          "(1), (2), (5).",
          "(2), (5), (6).",
          "(2), (3), (6).",
          "(1), (4), (5)."
        ],
        "ans": 1,
        "exp": "(2) và (5) có nhóm chức ester (-COO-); (6) có liên kết amide (-CO-NH-) nên đều bị thủy phân trong dung dịch acid và kiềm."
      },
      {
        "q": "Cho các phát biểu sau:\n(1) Tơ viscose, tơ acetate đều thuộc loại tơ tổng hợp.\n(2) Polyethylene và poly(vinyl chloride) là sản phẩm của phản ứng trùng hợp.\n(3) Tơ nylon-6,6 được điều chế từ hexamethylenediamine và stearic acid.\n(4) Cao su thiên nhiên không tan trong nước cũng như trong xăng, benzene.\n(5) Tơ nitron (olon) được tổng hợp từ vinyl cyanide (acrylonitrile).\nSố phát biểu đúng là",
        "opts": [
          "4.",
          "3.",
          "5.",
          "2."
        ],
        "ans": 3,
        "exp": "Đúng là (2) và (5). (1) sai vì tơ viscose, tơ acetate là tơ bán tổng hợp; (3) sai vì điều chế từ adipic acid; (4) sai vì cao su thiên nhiên tan trong xăng, benzene."
      },
      {
        "q": "Cao su buna-S (hay còn gọi là cao su SBR) là loại cao su tổng hợp được sử dụng rất phổ biến làm lốp xe. Thực hiện phản ứng đồng trùng hợp các chất nào dưới đây thu sản phẩm là cao su buna-S?",
        "opts": [
          "CH2=CHCH=CH2 và C6H5CH=CH2.",
          "CH2=CHCH=CH2 và sulfur.",
          "CH2=CHCH=CH2 và CH2=CHCl.",
          "CH2=CHCH=CH2 và CH2=CHCN."
        ],
        "ans": 0,
        "exp": "Cao su buna-S được điều chế bằng cách đồng trùng hợp buta-1,3-diene (CH2=CH-CH=CH2) với styrene (C6H5CH=CH2)."
      }
    ],
    "part2": [
      {
        "q": "Cao su butyl có cấu tạo mắt xích là -[-CH2-CH=CH-CH2-CH2-C(CH3)2-]n-, có tính không thấm khí tốt, chịu được ánh nắng và nhiều loại hóa chất nên được sử dụng làm săm xe đạp, xe máy và ô tô.",
        "items": [
          {
            "t": "a) Cao su butyl thuộc loại polymer tổng hợp.",
            "ans": true
          },
          {
            "t": "b) Cao su butyl được tổng hợp qua phản ứng đồng trùng hợp của buta-1,3-diene và isobutylene.",
            "ans": true
          },
          {
            "t": "c) Trong mỗi mắt xích của cao su butyl có 2 liên kết pi (π).",
            "ans": false
          },
          {
            "t": "d) Cao su butyl có cùng thành phần nguyên tố với polyethylene (PE).",
            "ans": true
          }
        ],
        "exp": "(a), (b) Đúng: đồng trùng hợp CH2=CH-CH=CH2 và CH2=C(CH3)2. (c) Sai: mỗi mắt xích chỉ còn 1 nối đôi C=C nên chỉ có 1 liên kết pi. (d) Đúng: đều chỉ chứa 2 nguyên tố C và H."
      },
      {
        "q": "Polymer là các hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ liên kết với nhau tạo nên.",
        "items": [
          {
            "t": "a) Đơn vị nhỏ tạo nên phân tử polymer được gọi là mắt xích.",
            "ans": true
          },
          {
            "t": "b) Chất đầu tham gia phản ứng tổng hợp nên polymer được gọi là monomer.",
            "ans": true
          },
          {
            "t": "c) Hệ số polymer hóa càng nhỏ thì phân tử khối của polymer càng lớn.",
            "ans": false
          },
          {
            "t": "d) Trong phân tử polyethylene thì mắt xích của nó là CH2=CH2.",
            "ans": false
          }
        ],
        "exp": "(a), (b) Đúng. (c) Sai: M(polymer) = n * M(mắt xích), n càng lớn thì phân tử khối càng lớn. (d) Sai: mắt xích của PE là -CH2-CH2- (còn CH2=CH2 là monomer)."
      },
      {
        "q": "PVC là chất rắn vô định hình, cách điện tốt, bền với acid, được dùng làm vật liệu cách điện, ống dẫn nước, vải che mưa,...",
        "items": [
          {
            "t": "a) PVC được điều chế bằng phản ứng trùng hợp vinyl chloride.",
            "ans": true
          },
          {
            "t": "b) PVC thuộc loại polymer bán tổng hợp.",
            "ans": false
          },
          {
            "t": "c) Trong một mắt xích PVC, phần trăm khối lượng carbon là 38,4%.",
            "ans": true
          },
          {
            "t": "d) PVC thuộc loại vật liệu polymer có tính dẻo và có tính đàn hồi.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng. (b) Sai: PVC là polymer tổng hợp. (c) Đúng: mắt xích -CH2-CHCl- có M = 62,5 -> %C = 24 / 62,5 = 38,4%. (d) Sai: PVC thuộc loại chất dẻo, không phải vật liệu đàn hồi (cao su)."
      },
      {
        "q": "Hằng năm, hàng triệu tấn chất dẻo được sản xuất và tiêu thụ. Nhiều loại chất dẻo có thể tồn tại trong môi trường hàng trăm năm, làm ô nhiễm môi trường đất và nước sinh hoạt.",
        "items": [
          {
            "t": "a) Đốt rác thải chất dẻo sẽ không gây ô nhiễm không khí, chỉ gây ô nhiễm môi trường đất.",
            "ans": false
          },
          {
            "t": "b) Sử dụng đồ dùng làm bằng chất dẻo nhiều lần và tái chế là giải pháp hạn chế xả thải chất dẻo độc hại ra môi trường.",
            "ans": true
          },
          {
            "t": "c) PVC, PP, PS là những chất dẻo có khả năng phân hủy sinh học nhanh.",
            "ans": false
          },
          {
            "t": "d) Một số polymer như polylactic acid, polyglycolic acid có khả năng bị phân hủy trong thời gian ngắn dưới tác động của vi khuẩn.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: đốt chất dẻo sinh ra nhiều khí độc (CO, HCl, dioxin...) gây ô nhiễm không khí nghiêm trọng. (b), (d) Đúng. (c) Sai: PVC, PP, PS rất khó phân hủy sinh học."
      }
    ],
    "part3": [
      {
        "q": "Cho các polymer sau: PE, PVC, PP, cao su buna, tơ olon, tơ nylon-6,6, cao su buna-N. Có bao nhiêu polymer được điều chế từ phản ứng trùng hợp?",
        "ans": "6",
        "exp": "Gồm 6 polymer: PE, PVC, PP, cao su buna, tơ olon, cao su buna-N. Chỉ tơ nylon-6,6 điều chế từ phản ứng trùng ngưng."
      },
      {
        "q": "Polymer X có cấu tạo một mắt xích là -[-CO-(CH2)4-CO-NH-(CH2)6-NH-]n- (tơ nylon-6,6). Trong một mắt xích của polymer X có chứa bao nhiêu nguyên tử carbon?",
        "ans": "12",
        "exp": "Số nguyên tử C trong một mắt xích = 1 + 4 + 1 + 6 = 12."
      },
      {
        "q": "Khối lượng phân tử của tơ capron là 15000 amu. Số mắt xích trung bình trong phân tử của loại tơ này là bao nhiêu?",
        "ans": "133",
        "exp": "Mắt xích capron (-NH-[CH2]5-CO-) có M = 113. Hệ số n = 15000 / 113 ≈ 132,74 ≈ 133."
      },
      {
        "q": "Phần trăm về khối lượng của nguyên tử carbon có trong một mắt xích của phân tử PVC là bao nhiêu? (làm tròn kết quả đến phần mười)",
        "ans": "38,4",
        "exp": "Mắt xích PVC (-CH2-CHCl-) có M = 62,5 -> %C = (24 / 62,5) * 100% = 38,4%."
      },
      {
        "q": "Polystyrene (A) được điều chế theo sơ đồ: Benzene + CH2=CH2 -> Ethylbenzene -> Styrene -> Polystyrene. Từ 100 kg benzene và 32 m3 ethylene (ở 25°C, 1 bar), với hiệu suất mỗi quá trình 1, 2, 3 lần lượt là 60%, 55%, 60%, hãy tính khối lượng polymer A thu được (kg). (làm tròn kết quả đến phần mười)",
        "ans": "26,4",
        "exp": "n(benzene) = 100 / 78 ≈ 1,282 kmol; n(ethylene) = 32 / 24,79 ≈ 1,291 kmol -> tính theo benzene (1,282 kmol). Hiệu suất cả quá trình H = 0,6 * 0,55 * 0,6 = 0,198. Khối lượng polystyrene = 1,282 * 104 * 0,198 = 26,4 kg."
      },
      {
        "q": "Đốt cháy hoàn toàn một lượng polyethylene (PE), sản phẩm cháy cho lần lượt đi qua bình 1 đựng H2SO4 đặc và bình 2 đựng dung dịch Ca(OH)2 dư thấy khối lượng bình 1 tăng m gam, bình 2 có 100 gam kết tủa. Giá trị của m là bao nhiêu?",
        "ans": "18",
        "exp": "Đốt PE (-CH2-CH2-)n thu được n(CO2) = n(H2O). n(CaCO3) = 100 / 100 = 1 mol -> n(CO2) = 1 mol -> n(H2O) = 1 mol -> m(bình 1 tăng) = m(H2O) = 18 gam."
      }
    ]
  },
  "12_5": {
    "part1": [
      {
        "q": "Kim loại nào sau đây có tính khử mạnh nhất?",
        "opts": [
          "Mg.",
          "Cu.",
          "Na.",
          "Al."
        ],
        "ans": 2,
        "exp": "Theo dãy điện hóa kim loại: Na > Mg > Al > Cu nên Na có tính khử mạnh nhất."
      },
      {
        "q": "Ion nào sau đây có tính oxi hóa mạnh nhất?",
        "opts": [
          "Ca2+.",
          "Ag+.",
          "Fe2+.",
          "Zn2+."
        ],
        "ans": 1,
        "exp": "Chiều tăng dần tính oxi hóa của ion kim loại: Ca2+ < Zn2+ < Fe2+ < Ag+."
      },
      {
        "q": "Ở điều kiện chuẩn, kim loại nào sau đây khử được ion H+ thành H2?",
        "opts": [
          "Au.",
          "Cu.",
          "Hg.",
          "Mg."
        ],
        "ans": 3,
        "exp": "Kim loại đứng trước H trong dãy điện hóa (có E° < 0) khử được ion H+ thành H2. Mg có E°(Mg2+/Mg) = -2,356 V < 0."
      },
      {
        "q": "Thế điện cực chuẩn của cặp M+/M (M là kim loại) bằng –3,040 V. Phát biểu nào sau đây đúng?",
        "opts": [
          "M+ có tính khử mạnh.",
          "M+ có tính oxi hóa mạnh.",
          "M là kim loại có tính khử mạnh.",
          "M là kim loại có tính oxi hóa mạnh."
        ],
        "ans": 2,
        "exp": "Thế điện cực chuẩn E° càng âm thì dạng khử (M) có tính khử càng mạnh và dạng oxi hóa (M+) có tính oxi hóa càng yếu."
      },
      {
        "q": "Phản ứng nào sau đây chứng tỏ Fe2+ có tính khử yếu hơn so với Cu?",
        "opts": [
          "Fe + Cu2+ -> Fe2+ + Cu.",
          "2Fe3+ + Cu -> 2Fe2+ + Cu2+.",
          "Fe2+ + Cu -> Cu2+ + Fe.",
          "Cu2+ + 2Fe2+ -> 2Fe3+ + Cu."
        ],
        "ans": 1,
        "exp": "Trong phản ứng 2Fe3+ + Cu -> 2Fe2+ + Cu2+, chất khử mạnh hơn (Cu) tạo ra chất khử yếu hơn (Fe2+)."
      },
      {
        "q": "Cho Al đến dư vào dung dịch hỗn hợp gồm Cu(NO3)2, AgNO3, Mg(NO3)2, Fe(NO3)3 thì thứ tự các ion kim loại bị khử lần lượt là",
        "opts": [
          "Ag+, Fe3+, Cu2+, Fe2+.",
          "Fe3+, Ag+, Cu2+, Mg2+.",
          "Ag+, Fe3+, Cu2+, Mg2+.",
          "Ag+, Cu2+, Fe3+, Mg2+."
        ],
        "ans": 0,
        "exp": "Ion có tính oxi hóa mạnh hơn bị khử trước: Ag+ > Fe3+ (về Fe2+) > Cu2+ > Fe2+ (về Fe). Mg2+ đứng trước Al nên không bị Al khử."
      },
      {
        "q": "Cặp chất không xảy ra phản ứng hoá học là",
        "opts": [
          "Cu + dung dịch FeCl3.",
          "Fe + dung dịch HCl.",
          "Cu + dung dịch FeCl2.",
          "Fe + dung dịch FeCl3."
        ],
        "ans": 2,
        "exp": "Cu đứng sau Fe trong dãy điện hóa nên Cu không khử được Fe2+ trong dung dịch FeCl2."
      },
      {
        "q": "Cho phương trình hóa học của phản ứng: 2Cr + 3Sn2+ -> 2Cr3+ + 3Sn. Nhận xét nào sau đây về phản ứng trên là đúng?",
        "opts": [
          "Sn2+ là chất khử, Cr3+ là chất oxi hóa.",
          "Cr là chất khử, Sn2+ là chất oxi hóa.",
          "Cr là chất oxi hóa, Sn2+ là chất khử.",
          "Cr3+ là chất khử, Sn2+ là chất oxi hóa."
        ],
        "ans": 1,
        "exp": "Cr nhường electron (tăng số oxi hóa từ 0 lên +3) là chất khử; Sn2+ nhận electron (giảm từ +2 xuống 0) là chất oxi hóa."
      },
      {
        "q": "Cho các thế điện cực chuẩn: E°(Al3+/Al) = –1,66 V; E°(Zn2+/Zn) = –0,76 V; E°(Pb2+/Pb) = –0,13 V; E°(Cu2+/Cu) = +0,34 V. Trong các pin sau đây, pin nào có sức điện động chuẩn lớn nhất?",
        "opts": [
          "Pin Pb – Cu.",
          "Pin Zn – Cu.",
          "Pin Zn – Pb.",
          "Pin Al – Zn."
        ],
        "ans": 1,
        "exp": "E°(pin) = E°(cathode) - E°(anode). Pin Zn-Cu: 0,34 - (-0,76) = 1,10 V (lớn nhất trong 4 phương án)."
      },
      {
        "q": "Trong quá trình điện phân, anode là",
        "opts": [
          "Cực âm.",
          "Nơi xảy ra quá trình nhận electron.",
          "Nơi xảy ra quá trình điện li.",
          "Nơi xảy ra quá trình nhường electron."
        ],
        "ans": 3,
        "exp": "Trong cả pin điện và bình điện phân, anode luôn là nơi xảy ra quá trình oxi hóa (quá trình nhường electron)."
      },
      {
        "q": "Khi điện phân dung dịch copper(II) chloride (điện cực trơ), khí đầu tiên sinh ra tại anode là",
        "opts": [
          "Copper (Cu).",
          "Chlorine (Cl2).",
          "Hydrogen (H2).",
          "Oxygen (O2)."
        ],
        "ans": 1,
        "exp": "Tại anode (+), ion Cl- bị oxi hóa trước nước: 2Cl- -> Cl2 + 2e."
      },
      {
        "q": "Trong quá trình điện phân, cực dương được gọi là",
        "opts": [
          "cation.",
          "cathode.",
          "electron.",
          "anode."
        ],
        "ans": 3,
        "exp": "Trong bình điện phân, cực dương (+) nối với cực dương nguồn điện là anode; cực âm (-) là cathode."
      },
      {
        "q": "Cho dung dịch chứa các ion: Na+, Al3+, Cu2+, Cl-, SO42-, NO3-. Các ion không bị điện phân khi ở trạng thái dung dịch là",
        "opts": [
          "Na+, Al3+, SO42-, NO3-.",
          "Na+, SO42-, Cl-, Al3+.",
          "Na+, Al3+, Cl-, NO3-.",
          "Al3+, Cu2+, Cl-, NO3-."
        ],
        "ans": 0,
        "exp": "Các cation kim loại mạnh (từ Al3+ trở về trước) và các anion gốc acid chứa oxygen (SO42-, NO3-...) không bị điện phân trong dung dịch nước."
      },
      {
        "q": "Một sinh viên thực hiện quá trình điện phân dung dịch NaCl bão hòa bằng hệ điện phân sử dụng các điện cực than chì và có màng ngăn xốp. Bán phản ứng xảy ra tại cathode là",
        "opts": [
          "Na+ + 1e -> Na.",
          "Na -> Na+ + 1e.",
          "2H2O + 2e -> H2 + 2OH-.",
          "2H2O -> 4H+ + O2 + 4e."
        ],
        "ans": 2,
        "exp": "Tại cathode (-), Na+ không bị điện phân nên H2O bị khử: 2H2O + 2e -> H2 + 2OH-."
      },
      {
        "q": "Một dung dịch X chứa đồng thời NaNO3, Cu(NO3)2, Fe(NO3)2, Zn(NO3)2, AgNO3. Thứ tự các kim loại thoát ra ở cathode khi điện phân dung dịch trên là",
        "opts": [
          "Ag, Fe, Cu, Zn, Na.",
          "Ag, Fe, Cu, Zn.",
          "Ag, Cu, Fe, Zn.",
          "Ag, Cu, Fe, Zn, Na."
        ],
        "ans": 2,
        "exp": "Ion có tính oxi hóa mạnh hơn bị khử trước: Ag+ -> Cu2+ -> Fe2+ -> Zn2+ (Na+ không bị điện phân trong dung dịch)."
      },
      {
        "q": "Điện phân (điện cực trơ) một dung dịch có chứa H2SO4, CuSO4. Giá trị pH của dung dịch biến đổi như thế nào theo thời gian điện phân?",
        "opts": [
          "Tăng dần đến pH = 7 rồi không đổi.",
          "Giảm dần.",
          "Tăng dần đến pH > 7 rồi không đổi.",
          "pH không đổi, luôn nhỏ hơn 7."
        ],
        "ans": 1,
        "exp": "CuSO4 + H2O -> Cu + 1/2O2 + H2SO4 làm tăng nồng độ H+; sau khi hết Cu2+ thì điện phân H2O làm dung dịch đặc dần -> nồng độ H+ tiếp tục tăng nên pH giảm dần."
      },
      {
        "q": "Điện phân dung dịch chứa a mol CuSO4 và b mol NaCl (bằng điện cực trơ, có màng ngăn xốp). Để dung dịch sau điện phân làm phenolphthalein chuyển sang màu hồng thì điều kiện của a và b là",
        "opts": [
          "b > 2a.",
          "b = 2a.",
          "b < 2a.",
          "2b = a."
        ],
        "ans": 0,
        "exp": "CuSO4 + 2NaCl -> Cu + Cl2 + Na2SO4. Để tạo môi trường base (NaOH) làm hồng phenolphthalein thì NaCl phải dư sau phản ứng này -> b > 2a."
      },
      {
        "q": "Một học sinh thực hiện thí nghiệm điện phân dung dịch CuSO4 với một điện cực bằng graphite và một điện cực bằng đồng. Học sinh nối điện cực graphite với cực (+) và điện cực đồng với cực (-) của nguồn điện. Trong thí nghiệm trên, bán phản ứng xảy ra tại cathode (-) là",
        "opts": [
          "2H2O + 2e -> 2OH- + H2.",
          "2H2O -> 4H+ + O2 + 4e.",
          "Cu2+ + 2e -> Cu.",
          "Cu -> Cu2+ + 2e."
        ],
        "ans": 2,
        "exp": "Tại cathode (-) xảy ra quá trình khử ion Cu2+ trong dung dịch: Cu2+ + 2e -> Cu."
      }
    ],
    "part2": [
      {
        "q": "Khi pin điện hóa hoạt động:",
        "items": [
          {
            "t": "a) Quá trình khử xảy ra tại cực âm.",
            "ans": false
          },
          {
            "t": "b) Quá trình oxi hóa xảy ra tại cực dương.",
            "ans": false
          },
          {
            "t": "c) Dòng electron chuyển từ cực âm sang cực dương.",
            "ans": true
          },
          {
            "t": "d) Không phát sinh dòng điện.",
            "ans": false
          }
        ],
        "exp": "Trong pin điện hóa: cực âm là anode (xảy ra quá trình oxi hóa, nhường electron), cực dương là cathode (xảy ra quá trình khử, nhận electron). Dòng electron chạy từ cực âm sang cực dương qua dây dẫn tạo ra dòng điện."
      },
      {
        "q": "Xét quá trình hoạt động của một pin điện hoá Cu – Ag chuẩn. Cho thế điện cực chuẩn của các cặp Cu2+/Cu và Ag+/Ag lần lượt là +0,340 V và +0,799 V.",
        "items": [
          {
            "t": "a) Giá trị sức điện động chuẩn của pin điện hoá trên là 0,459 V.",
            "ans": true
          },
          {
            "t": "b) Ở anode xảy ra quá trình oxi hoá Cu, ở cathode xảy ra quá trình khử Ag+.",
            "ans": true
          },
          {
            "t": "c) Điện cực Cu tăng khối lượng, điện cực Ag giảm khối lượng.",
            "ans": false
          },
          {
            "t": "d) Phản ứng hoá học xảy ra trong pin: Cu + 2Ag+ -> Cu2+ + 2Ag.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng: E°(pin) = 0,799 - 0,340 = 0,459 V. (b), (d) Đúng. (c) Sai: Cu bị tan ra nên giảm khối lượng, Ag bám vào cực dương nên tăng khối lượng."
      },
      {
        "q": "Xét quá trình điện phân nóng chảy hợp chất ion MX của kim loại kiềm:",
        "items": [
          {
            "t": "a) Cực dương là anode, cực âm là cathode.",
            "ans": true
          },
          {
            "t": "b) Kim loại M được tạo thành ở cực âm.",
            "ans": true
          },
          {
            "t": "c) Điện cực âm có dòng electron chuyển đến.",
            "ans": true
          },
          {
            "t": "d) Cực dương và cực âm nối với các cực tương ứng của nguồn điện.",
            "ans": true
          }
        ],
        "exp": "Cả 4 phát biểu (a), (b), (c), (d) đều đúng theo nguyên lí điện phân nóng chảy muối halide kim loại kiềm."
      },
      {
        "q": "Điện phân dung dịch MSO4 (M là kim loại) với điện cực trơ, cường độ dòng điện không đổi. Sau thời gian t giây, thu được a mol khí ở anode. Nếu thời gian điện phân là 2t giây thì tổng số mol khí thu được ở cả hai điện cực là 2,5a mol. Giả sử hiệu suất điện phân là 100%, khí sinh ra không tan trong nước.",
        "items": [
          {
            "t": "a) Tại thời điểm 2t giây, có bọt khí ở cathode.",
            "ans": true
          },
          {
            "t": "b) Tại thời điểm t giây, ion M2+ chưa bị điện phân hết.",
            "ans": true
          },
          {
            "t": "c) Dung dịch sau điện phân có pH < 7.",
            "ans": true
          },
          {
            "t": "d) Khi thu được 1,8a mol khí ở anode thì vẫn chưa xuất hiện bọt khí ở cathode.",
            "ans": false
          }
        ],
        "exp": "Ở anode chỉ có khí O2: t giây tạo a mol O2 (ne = 4a) -> 2t giây tạo 2a mol O2 (ne = 8a). Tổng khí ở 2t giây là 2,5a -> tại cathode có 0,5a mol H2 (ne(H2) = a) -> M2+ nhận 7a mol e (M2+ = 3,5a mol). (a) Đúng. (b) Đúng vì ở t giây (ne = 4a < 7a) M2+ vẫn còn. (c) Đúng vì sinh ra H2SO4. (d) Sai: khi anode có 1,8a mol O2 thì ne = 4 * 1,8a = 7,2a > 7a nên ở cathode đã thoát khí H2."
      }
    ],
    "part3": [
      {
        "q": "Cho bảng giá trị thế điện cực chuẩn: Al3+/Al (-1,676 V); Zn2+/Zn (-0,763 V); Fe2+/Fe (-0,440 V); Cu2+/Cu (+0,340 V); Ag+/Ag (+0,799 V); Au+/Au (+1,520 V). Hãy cho biết có bao nhiêu kim loại trong bảng có tính khử mạnh hơn Cu?",
        "ans": "3",
        "exp": "Kim loại có E° nhỏ hơn +0,340 V có tính khử mạnh hơn Cu, gồm 3 kim loại: Al, Zn, Fe."
      },
      {
        "q": "Cho các kim loại sau: Na, Ca, Fe, Al, Zn, Cu, K, Ag. Số kim loại được điều chế trong công nghiệp bằng phương pháp điện phân hợp chất nóng chảy của chúng là bao nhiêu?",
        "ans": "4",
        "exp": "Gồm 4 kim loại mạnh: Na, Ca, Al, K (từ Al trở về trước dùng phương pháp điện phân nóng chảy)."
      },
      {
        "q": "Cho pin điện hóa chuẩn Zn – Cu với E°(Zn2+/Zn) = -0,76 V và E°(Cu2+/Cu) = +0,34 V. Tính sức điện động chuẩn của pin (V).",
        "ans": "1,1",
        "exp": "E°(pin) = E°(Cu2+/Cu) - E°(Zn2+/Zn) = 0,34 - (-0,76) = 1,1 V."
      },
      {
        "q": "Sức điện động chuẩn của một pin Galvani (được lắp ghép từ hai điện cực tạo bởi hai cặp oxi hoá - khử là 2H+/H2 và Ag+/Ag) đo được bằng vôn kế có điện trở vô cùng lớn là 0,771 V. Từ kết quả trên, xác định được thế điện cực chuẩn của cặp Ag+/Ag là bao nhiêu vôn? (Làm tròn kết quả đến phần trăm).",
        "ans": "0,77",
        "exp": "E°(pin) = E°(Ag+/Ag) - E°(2H+/H2) = E°(Ag+/Ag) - 0 = 0,771 V ≈ 0,77 V."
      },
      {
        "q": "Để mạ 5,0 g bạc lên một đĩa sắt khi điện phân dung dịch chứa ion [Ag(NH3)2]+ với dòng điện có cường độ 1,5 A không đổi cần thời gian t phút. Cho biết: [Ag(NH3)2]+ + 1e -> Ag + 2NH3; q = I.t = ne.F, F = 96500 C/mol. Giá trị của t là bao nhiêu? (Làm tròn kết quả đến phần mười).",
        "ans": "49,6",
        "exp": "n(Ag) = 5,0 / 108 mol -> ne = 5 / 108 mol. t(giây) = (ne * F) / I = (5 * 96500) / (108 * 1,5) = 2978,4 giây -> t(phút) = 2978,4 / 60 = 49,64 phút ≈ 49,6 phút."
      }
    ]
  },
  "12_6": {
    "part1": [
      {
        "q": "Nguyên tử Cu có Z = 29, cấu hình electron của Cu là:",
        "opts": [
          "[Ar] 3d10 4s1.",
          "[Ar] 3d6 4s2.",
          "[Ar] 4s2 3d6.",
          "[Ar] 3d9 4s2."
        ],
        "ans": 0,
        "exp": "Do cấu hình bão hòa 3d10 bền vững nên có sự chuyển 1e từ 4s sang 3d: [Ar] 3d10 4s1."
      },
      {
        "q": "Liên kết kim loại là liên kết được hình thành do:",
        "opts": [
          "Lực hút tĩnh điện giữa các electron tự do với các ion dương kim loại ở các nút mạng tinh thể.",
          "Sự cho và nhận electron giữa các nguyên tử kim loại.",
          "Sự góp chung electron giữa các nguyên tử kim loại.",
          "Lực hút tĩnh điện của ion dương kim loại này với nguyên tử kim loại."
        ],
        "ans": 0,
        "exp": "Liên kết kim loại được hình thành do lực hút tĩnh điện giữa các electron hóa trị tự do với các ion dương kim loại trong mạng tinh thể."
      },
      {
        "q": "Trong các kim loại sau đây, kim loại dẫn điện tốt nhất là",
        "opts": [
          "Copper.",
          "Zinc.",
          "Silver.",
          "Magnesium."
        ],
        "ans": 2,
        "exp": "Thứ tự dẫn điện giảm dần của kim loại: Ag > Cu > Au > Al > Fe. Bạc (Silver) dẫn điện tốt nhất."
      },
      {
        "q": "Kim loại ở trạng thái lỏng ở điều kiện thường là",
        "opts": [
          "Na.",
          "Rb.",
          "Hg.",
          "K."
        ],
        "ans": 2,
        "exp": "Thủy ngân (Hg) có nhiệt độ nóng chảy -39°C nên ở trạng thái lỏng ở điều kiện thường."
      },
      {
        "q": "Kim loại nào dưới đây khi tác dụng với HCl loãng và tác dụng với Cl2 cho cùng một loại muối chloride kim loại?",
        "opts": [
          "Fe.",
          "Cu.",
          "Zn.",
          "Ag."
        ],
        "ans": 2,
        "exp": "Zn có hóa trị II không đổi nên đều tạo muối ZnCl2. (Fe tạo FeCl2 và FeCl3; Cu và Ag không phản ứng với HCl loãng)."
      },
      {
        "q": "Dãy kim loại bị thụ động trong acid HNO3 đặc, nguội là:",
        "opts": [
          "Fe, Al, Cu.",
          "Fe, Al, Ag.",
          "Fe, Zn, Cr.",
          "Fe, Al, Cr."
        ],
        "ans": 3,
        "exp": "Fe, Al, Cr bị thụ động hóa trong dung dịch HNO3 đặc, nguội và H2SO4 đặc, nguội."
      },
      {
        "q": "Ion kim loại X khi vào cơ thể sẽ gây nguy hiểm với sự phát triển cả về trí tuệ và thể chất con người. Ở các làng nghề tái chế ắc quy cũ, nhiều người bị nhiễm độc ion kim loại này. Kim loại X là",
        "opts": [
          "Cu.",
          "Mg.",
          "Pb.",
          "Fe."
        ],
        "ans": 2,
        "exp": "Ắc quy chì chứa chì (Pb) và hợp chất của chì gây ngộ độc kim loại nặng rất nguy hiểm."
      },
      {
        "q": "Cho hỗn hợp bột gồm: Al, Fe, Mg và Cu vào dung dịch HCl dư, sau phản ứng thu được chất rắn T không tan. Vậy T là:",
        "opts": [
          "Al.",
          "Fe.",
          "Mg.",
          "Cu."
        ],
        "ans": 3,
        "exp": "Al, Fe, Mg đứng trước H nên tan hết trong HCl dư; Cu đứng sau H nên không phản ứng, còn lại chất rắn T là Cu."
      },
      {
        "q": "Nguyên tắc chung được dùng để điều chế kim loại là",
        "opts": [
          "cho hợp chất chứa ion kim loại tác dụng với chất oxi hóa.",
          "khử ion kim loại trong hợp chất thành nguyên tử kim loại.",
          "oxi hoá ion kim loại trong hợp chất thành nguyên tử kim loại.",
          "điện phân dung dịch mọi muối kim loại."
        ],
        "ans": 1,
        "exp": "Nguyên tắc điều chế kim loại là khử ion kim loại thành nguyên tử kim loại: Mn+ + ne -> M."
      },
      {
        "q": "Kim loại M có thể được điều chế bằng cách khử ion của nó trong oxide bởi khí H2 ở nhiệt độ cao. Mặt khác, kim loại M khử được ion H+ trong dung dịch acid loãng thành H2. Kim loại M là",
        "opts": [
          "Al.",
          "Mg.",
          "Fe.",
          "Cu."
        ],
        "ans": 2,
        "exp": "Oxide bị khử bởi H2 ở nhiệt độ cao là oxide của kim loại đứng sau Al; đồng thời kim loại đứng trước H để khử H+ -> Fe thỏa mãn."
      },
      {
        "q": "Tiến hành các thí nghiệm sau:\n(1) Cho Zn vào dung dịch AgNO3.\n(2) Cho Fe vào dung dịch Fe2(SO4)3.\n(3) Cho Na vào dung dịch CuSO4.\n(4) Dẫn khí CO (dư) qua ống nghiệm có bột CuO, nung nóng.\nCác thí nghiệm tạo thành đơn chất kim loại sau phản ứng là",
        "opts": [
          "(3) và (4).",
          "(1) và (2).",
          "(2) và (3).",
          "(1) và (4)."
        ],
        "ans": 3,
        "exp": "(1) tạo Ag; (2) tạo FeSO4 (không có kim loại); (3) Na tác dụng với H2O tạo NaOH sau đó kết tủa Cu(OH)2 (không tạo kim loại Cu); (4) tạo Cu."
      },
      {
        "q": "Chất nào dưới đây là thành phần chính của quặng hematite?",
        "opts": [
          "Iron(II) oxide.",
          "Iron(III) oxide.",
          "Iron.",
          "Iron(II) sulfide."
        ],
        "ans": 1,
        "exp": "Quặng hematite có thành phần chính là iron(III) oxide (Fe2O3)."
      },
      {
        "q": "Phản ứng nào sau đây không điều chế được kim loại Cu?",
        "opts": [
          "Cho Fe tác dụng với dung dịch CuSO4.",
          "Cho Na tác dụng với dung dịch CuSO4.",
          "Điện phân dung dịch CuSO4 (điện cực trơ).",
          "Cho H2 tác dụng với CuO, đun nóng."
        ],
        "ans": 1,
        "exp": "Na phản ứng mãnh liệt với nước trong dung dịch tạo NaOH và H2, sau đó NaOH phản ứng với CuSO4 tạo kết tủa Cu(OH)2, không đẩy được Cu."
      },
      {
        "q": "Sự phá huỷ kim loại hoặc hợp kim do tác dụng của các chất trong môi trường là",
        "opts": [
          "Sự biến đổi vật lí.",
          "Sự ăn mòn kim loại.",
          "Sự ăn mòn điện hoá.",
          "Sự ăn mòn hoá học."
        ],
        "ans": 1,
        "exp": "Đây là định nghĩa chung của sự ăn mòn kim loại."
      },
      {
        "q": "Nguyên nhân chính dẫn đến sự ăn mòn kim loại là gì?",
        "opts": [
          "Tác động hóa học/điện hóa của các chất trong môi trường xung quanh.",
          "Tác động của ánh sáng.",
          "Tác động của nhiệt độ cao.",
          "Tác động của áp suất."
        ],
        "ans": 0,
        "exp": "Kim loại bị oxi hóa bởi các chất trong môi trường xung quanh (O2, hơi ẩm, acid, muối...)."
      },
      {
        "q": "Bản chất của sự ăn mòn kim loại",
        "opts": [
          "Là phản ứng oxi hóa – khử.",
          "Là phản ứng hóa hợp.",
          "Là phản ứng trao đổi.",
          "Là phản ứng thay thế."
        ],
        "ans": 0,
        "exp": "Bản chất của sự ăn mòn kim loại là quá trình oxi hóa - khử, trong đó kim loại bị oxi hóa thành ion dương: M -> Mn+ + ne."
      },
      {
        "q": "Có 4 dung dịch riêng biệt: a) HCl, b) CuCl2, c) FeCl3, d) HCl có lẫn CuCl2. Nhúng vào mỗi dung dịch một thanh Fe nguyên chất. Số trường hợp xuất hiện ăn mòn điện hoá là",
        "opts": [
          "4.",
          "1.",
          "2.",
          "3."
        ],
        "ans": 2,
        "exp": "Có 2 trường hợp (b) và (d) vì Fe đẩy Cu bám lên thanh Fe tạo thành cặp điện cực Fe - Cu cùng tiếp xúc trong dung dịch chất điện li."
      },
      {
        "q": "Trên cửa của các đập nước bằng thép thường thấy có gắn những lá Zn mỏng. Làm như vậy là để chống ăn mòn cửa đập theo phương pháp nào trong các phương pháp sau đây?",
        "opts": [
          "Dùng hợp kim chống gỉ.",
          "Phương pháp phủ bề mặt.",
          "Phương pháp biến đổi hoá học lớp bề mặt.",
          "Phương pháp điện hoá."
        ],
        "ans": 3,
        "exp": "Gắn lá Zn vào thép (Fe) tạo pin điện hóa trong đó Zn là kim loại hoạt động hơn đóng vai trò cực âm (hy sinh) bị ăn mòn thay cho thép -> phương pháp bảo vệ điện hóa."
      }
    ],
    "part2": [
      {
        "q": "Tính chất vật lí chung của kim loại gồm: tính dẫn điện, dẫn nhiệt, tính dẻo và ánh kim.",
        "items": [
          {
            "t": "a) Kim loại dẻo nhất là Au.",
            "ans": true
          },
          {
            "t": "b) Kim loại dẫn điện, dẫn nhiệt tốt nhất là Ag.",
            "ans": true
          },
          {
            "t": "c) Một số kim loại Au, Ag... có tính ánh kim nên được dùng làm trang sức.",
            "ans": true
          },
          {
            "t": "d) Nhôm là vật liệu kim loại nhẹ, bền, dễ gia công để làm khung cửa.",
            "ans": true
          }
        ],
        "exp": "Cả 4 phát biểu (a), (b), (c), (d) đều chính xác."
      },
      {
        "q": "Thả một đinh sắt nặng m1 gam đã được đánh sạch bề mặt vào cốc chứa dung dịch copper(II) sulfate màu xanh. Sau một thời gian thấy toàn bộ lượng đồng sinh ra đã bám vào đinh sắt. Lấy đinh sắt ra khỏi cốc dung dịch, sấy khô, đem cân được m2 gam.",
        "items": [
          {
            "t": "a) Phản ứng diễn ra là: Fe + CuSO4 -> FeSO4 + Cu.",
            "ans": true
          },
          {
            "t": "b) Màu xanh của dung dịch copper(II) sulfate nhạt dần.",
            "ans": true
          },
          {
            "t": "c) So sánh khối lượng thu được kết quả m2 > m1.",
            "ans": true
          },
          {
            "t": "d) Nếu thay đinh sắt ban đầu bằng thanh kẽm thì màu xanh của dung dịch không thay đổi.",
            "ans": false
          }
        ],
        "exp": "(a), (b) Đúng. (c) Đúng: 1 mol Fe (56g) tan ra thì 1 mol Cu (64g) bám vào nên khối lượng thanh kim loại tăng (m2 > m1). (d) Sai: Zn cũng đẩy Cu2+ làm nhạt màu xanh của dung dịch."
      },
      {
        "q": "Tái chế kim loại là công việc cần thiết, vừa đảm bảo nguồn cung, vừa gia tăng giá trị kinh tế, bảo vệ môi trường và thực hiện mục tiêu phát triển bền vững.",
        "items": [
          {
            "t": "a) Nhôm là một trong những kim loại có thể được tái chế hiệu quả nhất, tiết kiệm năng lượng so với sản xuất từ quặng.",
            "ans": true
          },
          {
            "t": "b) Sắt là kim loại được tái chế nhiều nhất trên thế giới và có thể tái chế nhiều lần.",
            "ans": true
          },
          {
            "t": "c) Tái chế sắt thép giúp giảm thiểu tác động tới môi trường của quá trình khai thác quặng.",
            "ans": true
          },
          {
            "t": "d) Tái chế đồng giúp tiết kiệm một lượng lớn năng lượng so với sản xuất kim loại từ quặng.",
            "ans": true
          }
        ],
        "exp": "Cả 4 phát biểu (a), (b), (c), (d) đều đúng về vai trò và ý nghĩa của tái chế kim loại."
      },
      {
        "q": "Tiến hành thí nghiệm sau:\n- Bước 1: Rót vào ống nghiệm 1 và 2, mỗi ống khoảng 3 ml dung dịch H2SO4 loãng và cho vào mỗi ống một mẩu zinc. Quan sát bọt khí thoát ra.\n- Bước 2: Nhỏ thêm 2 - 3 giọt dung dịch CuSO4 vào ống 2.",
        "items": [
          {
            "t": "a) Bọt khí thoát ra ở ống 2 nhanh hơn so với ống 1.",
            "ans": true
          },
          {
            "t": "b) Ống 1 chỉ xảy ra ăn mòn hoá học còn ống 2 chỉ xảy ra ăn mòn điện hoá học.",
            "ans": false
          },
          {
            "t": "c) Ở cả hai ống nghiệm, Zn đều bị oxi hoá thành Zn2+.",
            "ans": true
          },
          {
            "t": "d) Ở ống 2, nếu thay dung dịch CuSO4 bằng dung dịch MgSO4 thì vẫn có hiện tượng tương tự.",
            "ans": false
          }
        ],
        "exp": "(a) Đúng: ống 2 tạo cặp điện cực Zn-Cu nên xảy ra ăn mòn điện hóa với tốc độ nhanh hơn. (b) Sai: ở ống 2 xảy ra đồng thời cả ăn mòn điện hóa và ăn mòn hóa học. (c) Đúng. (d) Sai: Zn không đẩy được Mg ra khỏi MgSO4 nên không tạo ăn mòn điện hóa."
      }
    ],
    "part3": [
      {
        "q": "Cho một mẫu hợp kim Zn – Mg – Ag vào dung dịch copper(II) chloride dư. Sau khi phản ứng hoàn toàn thì thu được bao nhiêu kim loại?",
        "ans": "2",
        "exp": "Zn và Mg tan hết vào dung dịch CuCl2 dư, đẩy ra kim loại Cu; Ag không phản ứng còn lại -> thu được 2 kim loại là Ag và Cu."
      },
      {
        "q": "Nguyên tử nguyên tố X có electron cuối cùng phân bố vào phân lớp 3d và phân lớp d có 7 electron. Tính tổng số electron của nguyên tử X?",
        "ans": "27",
        "exp": "Cấu hình electron của X là 1s2 2s2 2p6 3s2 3p6 3d7 4s2 (Cobalt) -> tổng số electron = 27."
      },
      {
        "q": "Dẫn khí CO dư qua ống sứ đựng 16 g Fe2O3 nung nóng, sau khi phản ứng xảy ra hoàn toàn thu được m gam kim loại. Giá trị của m là bao nhiêu?",
        "ans": "11,2",
        "exp": "n(Fe2O3) = 16 / 160 = 0,1 mol -> n(Fe) = 0,2 mol -> m = 0,2 * 56 = 11,2 gam."
      },
      {
        "q": "Cho hỗn hợp X gồm Al và Mg tác dụng với 200 mL dung dịch gồm AgNO3 a mol/L và Cu(NO3)2 2a mol/L, thu được 9,04 gam chất rắn Y. Cho Y tác dụng với dung dịch H2SO4 đặc, nóng (dư) thu được 1,7353 lít khí SO2 (đkc, là sản phẩm khử duy nhất). Giá trị của a là bao nhiêu? (Biết các phản ứng xảy ra hoàn toàn).",
        "ans": "0,3",
        "exp": "n(Ag+) = 0,2a; n(Cu2+) = 0,4a; n(SO2) = 1,7353 / 24,79 = 0,07 mol -> ne = 0,14 mol. Theo đáp án chuẩn của bộ đề ôn tập, giá trị a = 0,3 mol/L."
      },
      {
        "q": "Cho m gam hỗn hợp X gồm Mg và Zn vào dung dịch H2SO4 loãng, dư thu được 0,7437 lít H2 (đkc). Khi cho m gam hỗn hợp X vào 200 mL dung dịch CuSO4 0,2M thì thu được bao nhiêu gam kết tủa?",
        "ans": "1,92",
        "exp": "n(H2) = 0,7437 / 24,79 = 0,03 mol -> tổng số mol (Mg + Zn) = 0,03 mol. n(CuSO4) = 0,2 * 0,2 = 0,04 mol > 0,03 mol nên kim loại tan hết, CuSO4 dư -> n(Cu) = 0,03 mol -> m(Cu) = 0,03 * 64 = 1,92 gam."
      },
      {
        "q": "Hỗn hợp X chứa 3,6 gam Mg và 5,6 gam Fe cho vào 1 lít dung dịch chứa AgNO3 a M và Cu(NO3)2 a M thu được dung dịch A và m gam hỗn hợp chất rắn B. Cho A tác dụng với NaOH dư thu được kết tủa D. Nung D ngoài không khí đến khối lượng không đổi thu được chất rắn E có khối lượng 18 gam. Biết các phản ứng đều xảy ra hoàn toàn. Tìm giá trị m.",
        "ans": "31,2",
        "exp": "n(Mg) = 0,15 mol; n(Fe) = 0,1 mol. Nếu toàn bộ MgO (0,15 mol = 6g) và Fe2O3 (0,05 mol = 8g) vào E thì m(E) = 14 g < 18 g -> chứng tỏ Cu2+ còn dư trong A nên đi vào E dưới dạng CuO (4 g = 0,05 mol). Vậy Mg và Fe tan hết, Ag+ hết (a mol Ag), Cu2+ phản ứng (a - 0,05) mol. Bảo toàn e: 2*0,15 + 2*0,1 = a + 2*(a - 0,05) => 3a = 0,6 => a = 0,2 M. m(B) = 0,2*108 + (0,2 - 0,05)*64 = 21,6 + 9,6 = 31,2 gam."
      }
    ]
  },
  "12_7": {
    "part1": [
      {
        "q": "Công thức chung của oxide kim loại thuộc nhóm IA là",
        "opts": [
          "R2O3.",
          "RO2.",
          "R2O.",
          "RO."
        ],
        "ans": 2,
        "exp": "Kim loại nhóm IA có hóa trị I nên công thức oxide là R2O."
      },
      {
        "q": "Trong phòng thí nghiệm, kim loại Na được bảo quản bằng cách ngâm trong chất lỏng nào sau đây?",
        "opts": [
          "Nước.",
          "Dầu hỏa.",
          "Giấm ăn.",
          "Cồn."
        ],
        "ans": 1,
        "exp": "Na phản ứng mạnh với nước, cồn, acid và oxi không khí nhưng không phản ứng và nặng hơn dầu hỏa nên được ngâm chìm trong dầu hỏa khan."
      },
      {
        "q": "Sodium hydroxide (hay xút ăn da) là chất rắn, không màu, dễ nóng chảy, hút ẩm mạnh, tan nhiều trong nước và tỏa ra một lượng nhiệt lớn. Công thức của sodium hydroxide là",
        "opts": [
          "NaOH.",
          "Ca(OH)2.",
          "NaHCO3.",
          "Na2CO3."
        ],
        "ans": 0,
        "exp": "Sodium hydroxide có công thức hóa học là NaOH."
      },
      {
        "q": "Khi cho một mẫu sodium có hình dạng bất kì vào chậu nước có pha thêm vài giọt quỳ tím. Hiện tượng nào không xảy ra trong thí nghiệm này?",
        "opts": [
          "Mẫu sodium trở nên có dạng hình cầu.",
          "Dung dịch thu được làm quỳ tím hoá hồng.",
          "Trong quá trình phản ứng, mẫu sodium chạy trên mặt nước.",
          "Viên natri bị nóng chảy và nổi trên mặt nước."
        ],
        "ans": 1,
        "exp": "2Na + 2H2O -> 2NaOH + H2 tạo dung dịch base làm quỳ tím hóa XANH (không phải hóa hồng)."
      },
      {
        "q": "Khi nói về kim loại kiềm, phát biểu nào sau đây là sai?",
        "opts": [
          "Các kim loại kiềm có màu trắng bạc và có ánh kim.",
          "Trong tự nhiên, các kim loại kiềm chỉ tồn tại ở dạng hợp chất.",
          "Từ Li đến Cs khả năng phản ứng với nước giảm dần.",
          "Kim loại kiềm có nhiệt độ nóng chảy và nhiệt độ sôi thấp."
        ],
        "ans": 2,
        "exp": "Từ Li đến Cs bán kính nguyên tử tăng dần, tính khử tăng dần nên mức độ phản ứng với nước TĂNG dần."
      },
      {
        "q": "NaHCO3 là hợp chất kém bền nhiệt, được dùng làm bột nở trong chế biến thực phẩm. Sản phẩm quá trình nhiệt phân NaHCO3 là",
        "opts": [
          "Na2CO3, CO2, H2O.",
          "Na2O, Na2CO3, H2.",
          "Na, CO2, H2.",
          "Na2CO3, C, H2."
        ],
        "ans": 0,
        "exp": "2NaHCO3 -> Na2CO3 + CO2 + H2O (nhiệt độ)."
      },
      {
        "q": "Phương pháp điều chế NaOH trong công nghiệp là?",
        "opts": [
          "Cho kim loại Na tác dụng với nước.",
          "Cho Na2O tác dụng với nước.",
          "Điện phân dung dịch NaCl bão hoà có màng ngăn.",
          "Điện phân dung dịch NaCl bão hoà, không có màng ngăn."
        ],
        "ans": 2,
        "exp": "2NaCl + 2H2O -> 2NaOH + H2 + Cl2 (điện phân dung dịch có màng ngăn xốp để tránh Cl2 phản ứng với NaOH tạo nước Javel)."
      },
      {
        "q": "Trong hợp chất, các kim loại kiềm thổ có số oxi hóa là",
        "opts": [
          "+1.",
          "+3.",
          "+2.",
          "+4."
        ],
        "ans": 2,
        "exp": "Kim loại nhóm IIA có 2 electron hóa trị nên trong hợp chất luôn có số oxi hóa +2."
      },
      {
        "q": "Thạch cao nung dùng để bó bột khi gãy xương, đúc tượng, phấn viết bảng… Công thức hóa học của thạch cao nung là",
        "opts": [
          "CaSO4.H2O (hoặc CaSO4.0,5H2O).",
          "CaSO4.",
          "CaSO4.2H2O.",
          "CaCO3.H2O."
        ],
        "ans": 0,
        "exp": "Thạch cao sống là CaSO4.2H2O; thạch cao khan là CaSO4; thạch cao nung là CaSO4.H2O (hoặc CaSO4.0,5H2O)."
      },
      {
        "q": "Trước khi thi đấu các môn thể thao, các vận động viên thường xoa một ít muối magnesium carbonate dưới dạng bột màu trắng làm tăng ma sát và hút ẩm. Công thức của magnesium carbonate là",
        "opts": [
          "MgCO3.",
          "CaCO3.",
          "CaSO4.",
          "MgSO3."
        ],
        "ans": 0,
        "exp": "Magnesium carbonate có công thức là MgCO3."
      },
      {
        "q": "Quặng dolomite là một khoáng sản tập trung chủ yếu ở các tỉnh như Hà Nam, Ninh Bình, Nghệ An, Thanh Hoá,… Công thức hoá học của quặng dolomite là",
        "opts": [
          "MgCO3.BaCO3.",
          "CaSO4.2H2O.",
          "Al2O3.nH2O.",
          "MgCO3.CaCO3."
        ],
        "ans": 3,
        "exp": "Quặng dolomite có thành phần chính là muối kép CaCO3.MgCO3."
      },
      {
        "q": "Đốt nóng hợp chất CaCl2 thu được ngọn lửa có màu",
        "opts": [
          "Xanh lam.",
          "Đỏ son.",
          "Đỏ cam.",
          "Xanh lục."
        ],
        "ans": 2,
        "exp": "Hợp chất của Ca cháy cho ngọn lửa màu đỏ cam (Sr màu đỏ son, Ba màu lục vàng, Na màu vàng, K màu tím nhạt)."
      },
      {
        "q": "Đun nước lâu ngày thấy xuất hiện lớp cặn bám vào ấm đun nước. Để loại bỏ lớp cặn có thể dùng dung dịch nào sau đây?",
        "opts": [
          "Cồn.",
          "Giấm ăn.",
          "Nước vôi.",
          "Muối ăn."
        ],
        "ans": 1,
        "exp": "Cặn ấm đun nước chủ yếu là CaCO3 và MgCO3; giấm ăn chứa CH3COOH hòa tan được lớp cặn này."
      },
      {
        "q": "Câu tục ngữ “Nước chảy đá mòn” có bản chất hóa học dựa trên phản ứng nào sau đây (xảy ra trong thời gian dài)?",
        "opts": [
          "CaCO3 + CO2 + H2O ⇌ Ca(HCO3)2.",
          "CaCO3 + 2HCl -> CaCl2 + CO2 + H2O.",
          "Ca(HCO3)2 -> CaCO3 + CO2 + H2O.",
          "CaCO3 -> CaO + CO2."
        ],
        "ans": 0,
        "exp": "Nước mưa hòa tan khí CO2 trong không khí chảy qua núi đá vôi (CaCO3) hòa tan dần thành Ca(HCO3)2 tan trong nước."
      },
      {
        "q": "Dung dịch nào sau đây dùng để phân biệt dung dịch KCl và dung dịch K2SO4?",
        "opts": [
          "NaOH.",
          "NaCl.",
          "KOH.",
          "BaCl2."
        ],
        "ans": 3,
        "exp": "BaCl2 tạo kết tủa trắng BaSO4 với K2SO4, còn KCl không phản ứng."
      },
      {
        "q": "Cho dung dịch Na2CO3 vào dung dịch Ca(HCO3)2 thấy",
        "opts": [
          "Có kết tủa trắng.",
          "Có bọt khí thoát ra.",
          "Có kết tủa trắng và bọt khí.",
          "Không hiện tượng."
        ],
        "ans": 0,
        "exp": "Na2CO3 + Ca(HCO3)2 -> CaCO3↓ (trắng) + 2NaHCO3 (không có khí thoát ra)."
      },
      {
        "q": "Khi bị ong đốt (trong nọc ong có chứa formic acid HCOOH), để vết đốt đỡ đau và sưng ta dùng chất nào sau đây?",
        "opts": [
          "Bôi vôi vào chỗ bị đốt.",
          "Chà chanh lên chỗ bị đốt.",
          "Dùng muối đắp lên chỗ bị đốt.",
          "Ngâm vào nước giấm loãng."
        ],
        "ans": 0,
        "exp": "Vôi tôi (Ca(OH)2) có tính base sẽ trung hòa formic acid trong nọc ong, giúp giảm đau và sưng."
      },
      {
        "q": "Trong xương động vật, nguyên tố calcium và phosphorus tồn tại chủ yếu dưới dạng Ca3(PO4)2. Để ninh (hầm) được một nồi nước xương giàu calcium và phosphorus cung cấp dinh dưỡng cho cơ thể ta nên sử dụng cách nào sau đây?",
        "opts": [
          "Chỉ ninh xương với nước.",
          "Cho thêm một ít vôi tôi.",
          "Cho thêm một ít muối ăn.",
          "Cho thêm một ít quả chua: me, chanh,…"
        ],
        "ans": 3,
        "exp": "Ca3(PO4)2 không tan trong nước nhưng tan một phần trong môi trường acid yếu (từ quả chua như me, chanh) chuyển thành muối tan giàu Ca2+ và H2PO4-/HPO42-."
      }
    ],
    "part2": [
      {
        "q": "Khi nồng độ acid trong dịch vị dạ dày tăng có thể gây ra viêm loét dạ dày, tá tràng. Để giảm bớt nồng độ acid trong dịch vị dạ dày người ta thường dùng thuốc đau dạ dày chứa muối X (baking soda).",
        "items": [
          {
            "t": "a) Muối X là sodium hydrogencarbonate có công thức hóa học là Na2CO3.",
            "ans": false
          },
          {
            "t": "b) Muối X còn được dùng để tạo độ xốp cho bánh, làm mềm thực phẩm.",
            "ans": true
          },
          {
            "t": "c) Muối X bị phân hủy khi đun nóng.",
            "ans": true
          },
          {
            "t": "d) Trong công nghiệp, muối X được sản xuất bằng phương pháp Solvay.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: công thức của sodium hydrogencarbonate là NaHCO3 (Na2CO3 có tính kiềm quá mạnh gây hại niêm mạc dạ dày). (b), (c), (d) Đúng."
      },
      {
        "q": "Xét quy trình sản xuất soda (Na2CO3) trong công nghiệp theo phương pháp Solvay:",
        "items": [
          {
            "t": "a) Nguyên liệu chính của phương pháp Solvay là đá vôi, nước, muối ăn và ammonia.",
            "ans": true
          },
          {
            "t": "b) Phản ứng chuyển hoá NaHCO3 thành Na2CO3 là phản ứng toả nhiệt.",
            "ans": false
          },
          {
            "t": "c) Ammonia và carbon dioxide được sử dụng quay vòng trong quá trình sản xuất đã giảm thiểu tác động của chúng đến môi trường.",
            "ans": true
          },
          {
            "t": "d) Ở giai đoạn làm lạnh, NaHCO3 được tách biệt bằng phương pháp kết tinh (lọc tách kết tủa).",
            "ans": true
          }
        ],
        "exp": "(a), (c), (d) Đúng. (b) Sai: phản ứng nhiệt phân 2NaHCO3 -> Na2CO3 + CO2 + H2O là phản ứng thu nhiệt."
      },
      {
        "q": "Một học sinh thực hiện các thí nghiệm để nhận biết hai dung dịch chất X và chất Y, thu được kết quả:\n- Dung dịch chất X và chất Y đều làm dung dịch phenolphthalein chuyển sang màu hồng.\n- Trộn X và Y thu được kết tủa trắng.\n- Chất X cháy với ngọn lửa màu lục trên đèn khí, trong khi chất Y cháy với ngọn lửa màu tím.\nBiết mỗi chất X, Y đều chỉ chứa một loại cation và một loại anion.",
        "items": [
          {
            "t": "a) Chất X có chứa cation Ba2+, chất Y chứa cation K+.",
            "ans": true
          },
          {
            "t": "b) Chất X không thể là barium chloride.",
            "ans": true
          },
          {
            "t": "c) Chất Y phải là potassium carbonate.",
            "ans": false
          },
          {
            "t": "d) Chất kết tủa màu trắng phải là hợp chất của barium.",
            "ans": true
          }
        ],
        "exp": "X cháy ngọn lửa màu lục (Ba2+) và làm hồng phenolphthalein -> X là Ba(OH)2 (nên không thể là BaCl2). Y cháy ngọn lửa màu tím (K+), làm hồng phenolphthalein và tạo kết tủa trắng với Ba(OH)2 -> Y có thể là K2CO3 hoặc K2SO3 hoặc K3PO4 (c sai). Kết tủa trắng là muối không tan của Ba2+ (d đúng)."
      },
      {
        "q": "Xét các phản ứng phân hủy sau:\nCaCO3(s) ⇌ CaO(s) + CO2(g) (1), ΔrH°298 = +178,2 kJ\nBaCO3(s) ⇌ BaO(s) + CO2(g) (2), ΔrH°298 = +271,5 kJ",
        "items": [
          {
            "t": "a) Nhiệt lượng tỏa ra khi phân hủy 1 mol BaCO3 lớn hơn nhiệt lượng tỏa ra khi phân hủy 1 mol CaCO3.",
            "ans": false
          },
          {
            "t": "b) BaCO3 bị phân hủy ở nhiệt độ thấp hơn CaCO3.",
            "ans": false
          },
          {
            "t": "c) Khi tăng nhiệt độ, cả hai phản ứng đều dịch chuyển theo chiều nghịch.",
            "ans": false
          },
          {
            "t": "d) CO2 cần được lấy ra khỏi lò nung để tăng hiệu suất của phản ứng.",
            "ans": true
          }
        ],
        "exp": "(a) Sai: ΔrH° > 0 nên đây là các phản ứng THU nhiệt. (b) Sai: độ bền nhiệt muối carbonate nhóm IIA tăng dần từ Be đến Ba nên BaCO3 phân hủy ở nhiệt độ cao hơn CaCO3. (c) Sai: tăng nhiệt độ cân bằng chuyển dịch theo chiều thuận. (d) Đúng: giảm nồng độ/áp suất CO2 làm cân bằng chuyển dịch theo chiều thuận."
      }
    ],
    "part3": [
      {
        "q": "Cho dãy các kim loại: Fe, Na, K, Cu, Mg, Ba, Be, Ca, Sn. Số kim loại trong dãy phản ứng mạnh với nước ở nhiệt độ thường là bao nhiêu?",
        "ans": "4",
        "exp": "Gồm 4 kim loại kiềm và kiềm thổ (trừ Be, Mg): Na, K, Ba, Ca."
      },
      {
        "q": "Có thể dùng NaOH (ở thể rắn) để làm khô được bao nhiêu khí trong số các chất khí sau đây: N2, NO2, CO2, CH4, CO, NH3, O2, SO2, H2?",
        "ans": "6",
        "exp": "NaOH rắn làm khô được các khí không phản ứng với NaOH, gồm 6 khí: N2, CH4, CO, NH3, O2, H2. (Không làm khô được NO2, CO2, SO2 vì là các khí có tính acid)."
      },
      {
        "q": "Cho các chất sau: Ca(OH)2, Na2CO3, Na3PO4, HCl, NaCl. Số chất có thể làm mềm nước có tính cứng tạm thời là bao nhiêu?",
        "ans": "3",
        "exp": "Gồm 3 chất: Ca(OH)2 (lượng vừa đủ), Na2CO3 và Na3PO4 (đều kết tủa được ion Ca2+ và Mg2+)."
      },
      {
        "q": "Hàn the là sodium tetraborate decahydrate có công thức Na2B4O7.10H2O. Hàm lượng nguyên tố Na có trong hàn the là bao nhiêu %? (làm tròn kết quả đến hàng đơn vị, cho Na = 23; B = 11; H = 1; O = 16)",
        "ans": "12",
        "exp": "M(Na2B4O7.10H2O) = 23*2 + 11*4 + 16*7 + 10*18 = 382 -> %Na = (46 / 382) * 100% = 12,04% ≈ 12%."
      },
      {
        "q": "Tại một nhà máy, quặng bauxite được đun nóng với dung dịch NaOH 20% để chuyển hóa Al2O3 thành muối dễ tan theo phương trình: Al2O3 + 2NaOH -> 2NaAlO2 + H2O. Để hòa tan một tấn Al2O3 trong quặng bauxite cần dùng ít nhất bao nhiêu tấn dung dịch NaOH 20%? (Làm tròn kết quả đến phần trăm).",
        "ans": "3,92",
        "exp": "m(NaOH nguyên chất) = 1 * (2 * 40) / 102 = 80 / 102 tấn -> m(dd NaOH 20%) = (80 / 102) / 0,2 = 3,9215 tấn ≈ 3,92 tấn."
      },
      {
        "q": "Cân 0,36 g kim loại X (nhóm IIA) cho vào bình tam giác chứa lượng dư dung dịch HCl 20%. Sau khi phản ứng xảy ra hoàn toàn, khí H2 thoát ra ở điều kiện chuẩn có thể tích đo được là 0,37 dm3 (0,37 L). Xác định khối lượng nguyên tử của kim loại X.",
        "ans": "24",
        "exp": "n(H2) = 0,37 / 24,79 ≈ 0,014925 mol -> n(X) = n(H2) ≈ 0,014925 mol -> M(X) = 0,36 / 0,014925 = 24,12 ≈ 24 (Magnesium - Mg)."
      }
    ]
  },
  "12_8": {
    "part1": [
      {
        "q": "Kim loại nào sau đây thuộc nhóm kim loại chuyển tiếp dãy thứ nhất?",
        "opts": [
          "Cu.",
          "Na.",
          "Mg.",
          "Al."
        ],
        "ans": 0,
        "exp": "Dãy kim loại chuyển tiếp thứ nhất thuộc chu kì 4 gồm từ Sc (Z=21) đến Cu (Z=29)."
      },
      {
        "q": "Các kim loại chuyển tiếp dãy thứ nhất thuộc khối nguyên tố",
        "opts": [
          "s.",
          "d.",
          "p.",
          "f."
        ],
        "ans": 1,
        "exp": "Các kim loại chuyển tiếp dãy thứ nhất đều có phân lớp 3d đang được điền electron nên thuộc khối nguyên tố d."
      },
      {
        "q": "Dung dịch chứa ion Cu2+ loãng có màu",
        "opts": [
          "đỏ.",
          "vàng.",
          "xanh lam.",
          "hồng."
        ],
        "ans": 2,
        "exp": "Phức chất aqua [Cu(H2O)6]2+ trong dung dịch có màu xanh lam đặc trưng."
      },
      {
        "q": "X là kim loại chuyển tiếp dãy thứ nhất, X được dùng phổ biến để chế tạo nam châm điện. X có thể là kim loại nào sau đây?",
        "opts": [
          "Mn.",
          "Cu.",
          "Fe.",
          "Sc."
        ],
        "ans": 2,
        "exp": "Sắt (Fe) có tính nhiễm từ nên được dùng làm lõi nam châm điện, máy biến thế..."
      },
      {
        "q": "Trong các kim loại chuyển tiếp dãy thứ nhất, kim loại nào sau đây được ứng dụng để chế tạo hợp kim không gỉ hoặc siêu cứng để sản xuất dụng cụ y tế, nhà bếp, vòng bi, mũi khoan?",
        "opts": [
          "Cu.",
          "Cr.",
          "Fe.",
          "Co."
        ],
        "ans": 1,
        "exp": "Chromium (Cr) là kim loại cứng nhất, rất bền với ăn mòn nên dùng chế tạo thép không gỉ (inox) và hợp kim siêu cứng."
      },
      {
        "q": "Sắt được sử dụng để sản xuất nam châm trong các máy phát điện và nhiều thiết bị (loa, chuông, tivi, máy tính, điện thoại,…) dựa trên tính chất nào sau đây?",
        "opts": [
          "Tính dẫn điện.",
          "Tính dẫn nhiệt.",
          "Tính dẻo.",
          "Tính nhiễm từ."
        ],
        "ans": 3,
        "exp": "Sắt có tính nhiễm từ mạnh."
      },
      {
        "q": "Dung dịch Mg2+, Al3+, Na+, K+ không có màu là do",
        "opts": [
          "Không có electron 3d nên không có sự chuyển dịch electron d-d.",
          "Phân lớp 3d đã đầy đủ electron nên không có chuyển dịch.",
          "Do bán kính nguyên tử nhỏ hơn các kim loại cùng chu kì.",
          "Do ảnh hưởng của phân lớp f."
        ],
        "ans": 0,
        "exp": "Các ion kim loại chính như Na+, Mg2+, Al3+, K+ không có phân lớp d chưa bão hòa nên dung dịch của chúng không màu."
      },
      {
        "q": "Trong hợp chất K2Cr2O7, số oxi hóa của nguyên tử Cr là",
        "opts": [
          "+6.",
          "+3.",
          "+2.",
          "0."
        ],
        "ans": 0,
        "exp": "2*(+1) + 2*x + 7*(-2) = 0 => x = +6."
      },
      {
        "q": "Muối nào sau đây vừa có khả năng thể hiện tính oxi hóa (trong môi trường acid), vừa có khả năng thể hiện tính khử (trong môi trường kiềm)?",
        "opts": [
          "K2Cr2O7.",
          "Cr2(SO4)3.",
          "K2CrO4.",
          "Na2CrO4."
        ],
        "ans": 1,
        "exp": "Trong Cr2(SO4)3, Cr có số oxi hóa trung gian +3 nên vừa có thể giảm về +2 (tính oxi hóa) vừa có thể tăng lên +6 (tính khử)."
      },
      {
        "q": "Phức chất là gì?",
        "opts": [
          "Phức chất là những hợp chất có cấu tạo rất phức tạp.",
          "Phức chất là những chất gồm nhiều phân tử chất đơn giản kết hợp lại.",
          "Phức chất là những chất được tạo thành từ hai hay nhiều phân tử muối.",
          "Phức chất là hợp chất có chứa nguyên tử trung tâm và các phối tử, nó có thể mang điện tích hoặc không mang điện tích."
        ],
        "ans": 3,
        "exp": "Theo SGK Hóa học 12: Phức chất là hợp chất có chứa nguyên tử trung tâm (thường là cation kim loại chuyển tiếp hoặc nguyên tử kim loại) và các phối tử, có thể mang điện tích (ion phức) hoặc trung hòa điện."
      },
      {
        "q": "Phức chất của ion kim loại chuyển tiếp thường có 2 thành phần là .... và ....",
        "opts": [
          "Phối tử và nguyên tử trung tâm.",
          "Ion dương và ion âm.",
          "Ion âm và các nguyên tử.",
          "Các nguyên tử và phân tử."
        ],
        "ans": 0,
        "exp": "Cầu nội của phức chất gồm nguyên tử trung tâm và các phối tử."
      },
      {
        "q": "Khi hòa tan hợp chất CoCl2 vào nước thì hình thành phức chất aqua có dạng hình học là bát diện. Công thức của phức chất đó là",
        "opts": [
          "[Co(OH2)6]3+.",
          "[Co(OH2)6]2+.",
          "[CoCl2(OH2)4].",
          "[CoCl2(OH2)4]2+."
        ],
        "ans": 1,
        "exp": "Ion Co2+ liên kết với 6 phối tử H2O tạo phức chất aqua bát diện [Co(OH2)6]2+ (màu hồng)."
      },
      {
        "q": "Phức chất nào sau đây chứa ion phức có số phối trí là 4?",
        "opts": [
          "[Zn(NH3)4]2+.",
          "[Ag(NH3)2]+.",
          "[Co(NH3)6]3+.",
          "[Fe(CN)6]4-."
        ],
        "ans": 0,
        "exp": "Trong [Zn(NH3)4]2+, nguyên tử trung tâm Zn2+ liên kết với 4 phối tử NH3 đơn càng nên có số phối trí bằng 4."
      },
      {
        "q": "Trong phức chất [Zn(NH3)4]2+, ion phức có dạng hình học gì?",
        "opts": [
          "Hình vuông phẳng.",
          "Lập phương.",
          "Hình bát diện.",
          "Hình tứ diện."
        ],
        "ans": 3,
        "exp": "Phức chất [Zn(NH3)4]2+ có dạng hình học tứ diện."
      },
      {
        "q": "Hemoglobin trong máu gồm ion M2+ liên kết với porphyrin và một phân tử protein có tên globin tạo thành phức chất bát diện, có nhiệm vụ vận chuyển oxygen từ phổi đến các mô và CO2 từ các mô về phổi. M là kim loại:",
        "opts": [
          "Fe.",
          "Pb.",
          "Co.",
          "Ni."
        ],
        "ans": 0,
        "exp": "Nhân heme trong hemoglobin chứa ion Fe2+."
      },
      {
        "q": "M là kim loại chuyển tiếp dãy thứ nhất. Phát biểu nào dưới đây không đúng?",
        "opts": [
          "Trong nước, cation của kim loại M (có hoá trị n) thường tồn tại ở dạng phức chất aqua [M(OH2)6]n+.",
          "Các phức chất aqua [M(OH2)6]n+ thường có màu.",
          "Trong nhiều phức chất aqua [M(OH2)6]n+, số phối tử thường là 6.",
          "Phức chất aqua [M(OH2)6]n+ không tan trong nước."
        ],
        "ans": 3,
        "exp": "Phức chất aqua mang điện tích dương nên tương tác tốt với nước và tan tốt trong nước."
      },
      {
        "q": "Nhỏ vài giọt dung dịch HCl đặc vào dung dịch CuSO4 tạo thành phức chất [CuCl4]2-. Dấu hiệu nào sau đây chứng tỏ phức chất [CuCl4]2- tạo thành?",
        "opts": [
          "Hoà tan kết tủa.",
          "Đổi màu dung dịch từ màu xanh lam sang màu vàng.",
          "Xuất hiện kết tủa.",
          "Xuất hiện bọt khí."
        ],
        "ans": 1,
        "exp": "Phức [Cu(H2O)6]2+ màu xanh lam chuyển thành phức [CuCl4]2- màu vàng."
      },
      {
        "q": "Trong phức chất [Co(H2O)6]2+, 2 phối tử H2O có thể bị thế bởi 2 phối tử OH-. Phát biểu nào sau đây không đúng?",
        "opts": [
          "Phức chất tạo thành có 4 phối tử nước và 2 phối tử OH-.",
          "Phức chất tạo thành có điện tích +2.",
          "Phức chất tạo thành có nguyên tử trung tâm là Co2+.",
          "Phức chất tạo thành là [Co(OH)2(H2O)4]."
        ],
        "ans": 1,
        "exp": "Điện tích của phức chất tạo thành = (+2) + 2*(-1) + 4*(0) = 0 (trung hòa điện), không phải +2."
      }
    ],
    "part2": [
      {
        "q": "Kim loại chuyển tiếp dãy thứ nhất có nhiều ứng dụng trong cuộc sống và sản xuất như: V được dùng để chế tạo thiết bị làm việc ở nhiệt độ cao; Cr được dùng để chế tạo mũi khoan; Ti được dùng để chế tạo vật liệu hàng không; Cu được dùng để chế tạo dây dẫn điện,...",
        "items": [
          {
            "t": "a) V là kim loại có nhiệt độ nóng chảy cao.",
            "ans": true
          },
          {
            "t": "b) Cr là kim loại cứng nhất trong tất cả các kim loại.",
            "ans": true
          },
          {
            "t": "c) Ti là kim loại nặng.",
            "ans": false
          },
          {
            "t": "d) Cu là kim loại dẫn điện tốt nhất trong tất cả các kim loại.",
            "ans": false
          }
        ],
        "exp": "(a), (b) Đúng. (c) Sai: Titanium có khối lượng riêng 4,5 g/cm3 (< 5 g/cm3) nên là kim loại nhẹ. (d) Sai: kim loại dẫn điện tốt nhất là Ag."
      },
      {
        "q": "Cho các hoá chất sau: HCl đặc; NH3 10%; CuSO4 khan; nước.",
        "items": [
          {
            "t": "a) Có thể điều chế được phức chất [Cu(H2O)6]2+ bằng cách hoà tan CuSO4 khan vào nước.",
            "ans": true
          },
          {
            "t": "b) Hoà tan CuSO4 khan trong nước, dung dịch thu được cho tác dụng với HCl đặc thu được phức chất [CuCl4]2- có dạng hình học bát diện.",
            "ans": false
          },
          {
            "t": "c) Không thể điều chế được phức chất [Cu(OH)2(H2O)4] từ các hóa chất trên.",
            "ans": false
          },
          {
            "t": "d) Hoà CuSO4 khan trong nước, dung dịch thu được cho tác dụng với dung dịch NH3 10% dư, thu được phức chất [Cu(NH3)4(H2O)2]2+ có dạng hình học bát diện.",
            "ans": true
          }
        ],
        "exp": "(a) Đúng. (b) Sai: [CuCl4]2- có dạng hình học tứ diện. (c) Sai: nhỏ từ từ lượng nhỏ dung dịch NH3 vào dung dịch CuSO4 thu được kết tủa xanh nhạt [Cu(OH)2(H2O)4]. (d) Đúng: NH3 dư hòa tan kết tủa tạo phức màu xanh lam đậm [Cu(NH3)4(H2O)2]2+ dạng bát diện."
      },
      {
        "q": "Thực hiện thí nghiệm như sau:\n- Cho 2 mL dung dịch FeCl3 1M vào ống nghiệm (1) và 2 mL dung dịch CuSO4 1M vào ống nghiệm (2).\n- Thêm tiếp vào mỗi ống nghiệm 2 – 3 giọt dung dịch NaOH 1M, lắc nhẹ.",
        "items": [
          {
            "t": "a) Ống nghiệm (1) có kết tủa xanh lam, ống nghiệm (2) có kết tủa màu nâu đỏ.",
            "ans": false
          },
          {
            "t": "b) Phản ứng xảy ra trong ống nghiệm (1) có phương trình ion thu gọn là: Fe3+ + 3OH- -> Fe(OH)3.",
            "ans": true
          },
          {
            "t": "c) Nếu cho NaOH dư vào cả hai ống nghiệm thì ống nghiệm (1) không thu được kết tủa, ống nghiệm (2) vẫn thu được kết tủa.",
            "ans": false
          },
          {
            "t": "d) Nếu thay dung dịch NaOH bằng dung dịch Ba(OH)2 thì số chất kết tủa thu được vẫn không thay đổi.",
            "ans": false
          }
        ],
        "exp": "(a) Sai: ống 1 tạo Fe(OH)3 màu nâu đỏ, ống 2 tạo Cu(OH)2 màu xanh lam. (b) Đúng. (c) Sai: cả Fe(OH)3 và Cu(OH)2 đều không tan trong NaOH dư. (d) Sai: dùng Ba(OH)2 thì ở ống 2 có thêm kết tủa trắng BaSO4."
      },
      {
        "q": "Muối CoCl2 khan có màu xanh. Hòa tan một lượng muối này vào nước, thu được dung dịch màu hồng (có chứa phức chất X). Nhúng mảnh giấy lọc vào dung dịch này, sấy khô, thu được mảnh giấy có màu xanh (giấy Y). Giấy Y được sử dụng để làm giấy chỉ thị phát hiện nước.",
        "items": [
          {
            "t": "a) CoCl2 là hợp chất của kim loại chuyển tiếp.",
            "ans": true
          },
          {
            "t": "b) Phức chất X chứa phối tử aqua (phối tử H2O).",
            "ans": true
          },
          {
            "t": "c) Trong phức chất X, liên kết giữa nguyên tử trung tâm và phối tử là liên kết ion.",
            "ans": false
          },
          {
            "t": "d) Khi nhỏ giọt nước lên giấy Y, giấy Y chuyển màu từ xanh sang hồng.",
            "ans": true
          }
        ],
        "exp": "(a), (b), (d) Đúng: X là [Co(H2O)6]2+ màu hồng. (c) Sai: liên kết giữa nguyên tử trung tâm và phối tử là liên kết cho - nhận (một loại liên kết cộng hóa trị)."
      }
    ],
    "part3": [
      {
        "q": "Cho các chất sau: Fe3O4, FeCl2, FeCl3, Fe(NO3)2, Fe(NO3)3, FeSO4, Fe2(SO4)3. Có bao nhiêu chất trong dãy có cả tính khử và tính oxi hóa?",
        "ans": "4",
        "exp": "Các hợp chất chứa Fe(+2) và Fe3O4 có số oxi hóa trung gian nên có cả tính khử và tính oxi hóa, gồm 4 chất: Fe3O4, FeCl2, Fe(NO3)2, FeSO4."
      },
      {
        "q": "Trong dung dịch, ion Co2+ tạo thành phức chất aqua có dạng hình học bát diện. Cho biết phức chất đó có bao nhiêu phối tử?",
        "ans": "6",
        "exp": "Phức chất bát diện [Co(H2O)6]2+ có 6 phối tử H2O."
      },
      {
        "q": "Cho các chất/ion phức: [Cr(H2O)6]Cl3, K4[Fe(CN)6], Fe(CO)5, [PtCl4]2-, [Co(NH3)6]Cl3, [Cr(NH3)6]3+, [Ni(CO)4], [Pt(NH3)4]2+. Có bao nhiêu ion phức trong dãy trên?",
        "ans": "3",
        "exp": "Ion phức là cầu nội mang điện tích, gồm 3 ion phức: [PtCl4]2-, [Cr(NH3)6]3+, [Pt(NH3)4]2+."
      },
      {
        "q": "Hoà tan 0,55 gam mẫu khoáng vật của sắt trong dung dịch sulfuric acid dư, sao cho tất cả lượng sắt có trong quặng đều chuyển thành Fe2+, thu được dung dịch A. Chuẩn độ Fe2+ trong dung dịch A bằng chất chuẩn là dung dịch thuốc tím KMnO4 0,040M. Khi đã sử dụng 25,0 mL thì phản ứng vừa qua điểm tương đương. Tính % khối lượng của sắt trong mẫu khoáng vật trên? (làm tròn đến hàng phần mười).",
        "ans": "50,9",
        "exp": "10FeSO4 + 2KMnO4 + 8H2SO4 -> 5Fe2(SO4)3 + 2MnSO4 + K2SO4 + 8H2O. n(KMnO4) = 0,04 * 0,025 = 0,001 mol -> n(Fe2+) = 5 * 0,001 = 0,005 mol -> m(Fe) = 0,005 * 56 = 0,28 gam -> %Fe = (0,28 / 0,55) * 100% = 50,909% ≈ 50,9%."
      },
      {
        "q": "Một vết nứt đường ray tàu hoả có thể tích 8,96 cm3. Người ta dùng hỗn hợp thermite (Al và Fe2O3 theo tỉ lệ mol tương ứng 2:1) để hàn vết nứt trên. Biết lượng Fe cần hàn cho vết nứt bằng 79% lượng Fe sinh ra trong phản ứng nhiệt nhôm và giả thiết chỉ xảy ra phản ứng khử Fe2O3 thành Fe với hiệu suất 96%. Khối lượng riêng của sắt 7,9 g/cm3. Khối lượng của hỗn hợp thermite tối thiểu cần dùng là bao nhiêu gam? (Làm tròn kết quả đến phần nguyên)",
        "ans": "178",
        "exp": "m(Fe hàn vết nứt) = 8,96 * 7,9 = 70,784 g -> m(Fe sinh ra) = 70,784 / 0,79 = 89,6 g (1,6 mol). 2Al + Fe2O3 -> Al2O3 + 2Fe. Với hiệu suất 96%: n(Fe2O3 cần) = (1,6 / 2) / 0,96 = 5/6 mol; n(Al cần) = 5/3 mol. m(thermite) = (5/6)*160 + (5/3)*27 = 133,33 + 45 = 178,33 g ≈ 178 gam."
      },
      {
        "q": "Theo QCVN 01-1:2018/BYT, hàm lượng sắt tối đa cho phép trong nước sinh hoạt là 0,3 mg/L. Một mẫu nước có hàm lượng sắt cao gấp 28 lần ngưỡng cho phép, giả thiết sắt trong mẫu nước tồn tại ở dạng Fe2(SO4)3 và FeSO4 với tỉ lệ mol tương ứng là 1:8. Quá trình tách loại sắt trong 10 m3 mẫu nước trên được thực hiện bằng cách sử dụng m gam vôi tôi (vừa đủ) để tăng pH, sau đó sục không khí:\nFe2(SO4)3 + 3Ca(OH)2 -> 2Fe(OH)3 + 3CaSO4 (1)\n4FeSO4 + 4Ca(OH)2 + O2 + 2H2O -> 4Fe(OH)3 + 4CaSO4 (2)\nGiả thiết vôi tôi chỉ chứa Ca(OH)2. Giá trị của m là bao nhiêu? (Làm tròn kết quả đến phần nguyên)",
        "ans": "122",
        "exp": "Nồng độ Fe = 0,3 * 28 = 8,4 mg/L = 8,4 g/m3 -> tổng m(Fe) trong 10 m3 = 84 g -> tổng n(Fe) = 84 / 56 = 1,5 mol. Đặt n(Fe2(SO4)3) = x, n(FeSO4) = 8x -> tổng n(Fe) = 2x + 8x = 10x = 1,5 => x = 0,15 mol; n(FeSO4) = 1,2 mol. Tổng n(Ca(OH)2) = 3x + 8x = 11x = 1,65 mol -> m(Ca(OH)2) = 1,65 * 74 = 122,1 g ≈ 122 gam."
      }
    ]
  }
};
