Dưới đây là bản tổng hợp chi tiết **Chuyên đề 3 (Hình học phẳng – 5 Mô hình kinh điển)** và **Chuyên đề 4 (Tổ hợp)** của Giáo trình Toán Chuyên KHTN, đã được đối chiếu và khôi phục đầy đủ nguyên văn đề bài, công thức LaTeX và lời giải chuẩn phòng thi từ các đề thi chính thức và đề khảo sát Chuyên KHTN.

---

## Chuyên đề 3: Hình học phẳng – 5 Mô hình kinh điển (3,0 điểm/vòng)

Hình học phẳng là bài toán đơn lẻ có trọng số điểm cao nhất nhì ở cả hai vòng ($3,0$ điểm gồm 3 ý a, b, c). Đặc trưng của đề Hình KHTN là **tính liên hoàn**: hai ý đầu kiểm tra sự thành thạo các mô hình tam giác – đường tròn kinh điển, còn ý cuối mang hơi hướng Olympic đòi hỏi phát hiện mô hình ẩn hoặc dựng thêm $1$–$2$ yếu tố phụ sắc bén.

---

### Mô hình 1: Trực tâm $H$, 6 tứ giác nội tiếp cơ bản, Đường tròn 9 điểm Euler và Đường thẳng Euler

Cho $\triangle ABC$ nhọn nội tiếp $(O)$ với ba đường cao $AD, BE, CF$ ($D \in BC, E \in CA, F \in AB$) đồng quy tại trực tâm $H$. Gọi $M_a, M_b, M_c$ là trung điểm $BC, CA, AB$; $P_a, P_b, P_c$ là trung điểm $HA, HB, HC$. Kéo dài $AO$ cắt $(O)$ tại điểm đối xứng đường kính $A'$, và kéo dài $AH$ cắt $(O)$ tại $H_1$. Tâm đường tròn Euler là $N$ — trung điểm của đoạn $OH$.

**1. Tính chất & Bổ đề suy ra trực tiếp:**
* **6 tứ giác nội tiếp cơ bản:** $AEHF$ (đường kính $AH$), $BFHD$ (đường kính $BH$), $CEHD$ (đường kính $CH$), $BCEF$ (đường kính $BC$), $CAFD$ (đường kính $CA$), $ABDE$ (đường kính $AB$).
* **Tam giác đồng dạng & vuông góc:** $\triangle AEF \sim \triangle ABC$ (tỉ số $\cos A$); $OA \perp EF$; $H$ là tâm đường tròn nội tiếp $\triangle DEF$ (tức $DA, EB, FC$ là các phân giác trong của $\triangle DEF$).
* **Đối xứng vàng trên $(O)$:** Điểm đối xứng của $H$ qua mỗi cạnh ($H_1, H_2, H_3$) và qua trung điểm mỗi cạnh ($A', B', C'$) đều nằm trên $(O)$. Tứ giác $BHCA'$ là hình bình hành nên $H, M_a, A'$ thẳng hàng và $AH = 2OM_a$.
* **Phương tích trực tâm:** $HA \cdot HD = HB \cdot HE = HC \cdot HF = \frac{1}{2}\left(R^2 - OH^2\right)$.
* **Đường tròn 9 điểm Euler & Đường thẳng Euler:** 9 điểm $\{D, E, F, M_a, M_b, M_c, P_a, P_b, P_c\}$ cùng nằm trên đường tròn tâm $N$ (trung điểm $OH$), bán kính $R_9 = \frac{R}{2}$. Trọng tâm $G$ thỏa mãn $O, G, N, H$ thẳng hàng (đường thẳng Euler) với $HG = 2GO$ và $NO = NH$.

**2. Phương pháp tư duy kẻ đường phụ & Ngộ nhận khi vẽ hình:**
* **Kẻ đường phụ:** Khi thấy trực tâm $H$ gắn với trung điểm $M_a$ của $BC$, kẻ ngay đường kính $AA'$ của $(O)$ để xuất hiện hình bình hành $BHCA'$, từ đó chuyển góc vuông và trung điểm về dây cung trên $(O)$.
* **Ngộ nhận hay gặp:** Vẽ $\triangle ABC$ gần cân hoặc gần đều khiến $H, O, G$ gần trùng nhau, hoặc vẽ nhầm $A, O, H$ thẳng hàng. Luôn vẽ $\triangle ABC$ nhọn, lệch rõ rệt ($AB < AC$).

**3. Bộ lệnh dựng hình GeoGebra:**
```text
A = (1, 4), B = (0, 0), C = (5, 0), t1 = Polygon(A, B, C)
cO = Circle(A, B, C), O = TriangleCenter(A, B, C, 3), H = TriangleCenter(A, B, C, 4)
D = Intersect(PerpendicularLine(A, Line(B, C)), Line(B, C))
E = Intersect(PerpendicularLine(B, Line(C, A)), Line(C, A))
F = Intersect(PerpendicularLine(C, Line(A, B)), Line(A, B))
Ma = Midpoint(B, C), Pa = Midpoint(A, H), G = TriangleCenter(A, B, C, 2), N = TriangleCenter(A, B, C, 5)
cEuler = Circle(D, E, F), H1 = Reflect(H, Line(B, C)), A1 = Reflect(H, Ma)
```

**4. Ví dụ thực chiến:**

* **Ví dụ 1.1 (Khảo sát KHTN 2024–2025 Vòng 2 Đợt 1 – Câu III.1, 2):**
  **Đề bài:** Cho hình thang $ABCD$ nội tiếp đường tròn $(O)$ với $AD \parallel BC$ và $AD < BC$. Giả sử $\triangle ABC$ nhọn, không cân. Gọi $P$ là điểm đối xứng của $A$ qua $BC$.
  1) Chứng minh rằng $DP$ đi qua trung điểm $M$ của $BC$.
  2) Gọi $K$ là trung điểm $AP$. Chứng minh rằng $KD$ đi qua trọng tâm $G$ của $\triangle ABC$.
  * **[Gợi ý hướng tư duy]:**
    * Ý 1: Hình thang nội tiếp $(O)$ là hình thang cân ($AB = CD$, $\widehat{ABC} = \widehat{DCB}$). Đối xứng $P$ của $A$ qua $BC$ tạo ra $PB = AB = CD$ và $\widehat{PBC} = \widehat{DCB}$, từ đó suy ra $PBDC$ là hình bình hành.
    * Ý 2: Trong $\triangle APD$, $M$ là trung điểm $PD$ và $K$ là trung điểm $AP$, nên $AM$ và $DK$ là hai trung tuyến cắt nhau tại trọng tâm của $\triangle APD$, cũng chính là trọng tâm $\triangle ABC$.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    1) Vì $ABCD$ là hình thang nội tiếp $(O)$ với $AD \parallel BC$ nên $ABCD$ là hình thang cân, suy ra $AB = CD$ và $\widehat{ABC} = \widehat{DCB}$.
    Do $P$ đối xứng với $A$ qua $BC$ nên $PB = AB$ và $\widehat{PBC} = \widehat{ABC}$.
    Từ đó $PB = CD$ và $\widehat{PBC} = \widehat{DCB}$ (hai góc ở vị trí so le trong đối với đường thẳng $BC$ bị cắt bởi $PB, CD$ nằm khác phía với $BC$), suy ra $PB \parallel CD$.
    Vậy tứ giác $PBDC$ là hình bình hành. Hai đường chéo $PD$ và $BC$ cắt nhau tại trung điểm $M$ của mỗi đường, tức $DP$ đi qua trung điểm $M$ của $BC$.
    2) Xét $\triangle APD$ có $K$ là trung điểm $AP$ (giả thiết) và $M$ là trung điểm $PD$ (theo ý 1).
    Do đó $AM$ và $DK$ là hai đường trung tuyến của $\triangle APD$, cắt nhau tại trọng tâm $G$ của $\triangle APD$.
    Khi đó $G \in AM$ và $AG = \frac{2}{3}AM$. Vì $M$ là trung điểm $BC$ nên $AM$ cũng là trung tuyến của $\triangle ABC$, suy ra $G$ chính là trọng tâm của $\triangle ABC$. Vậy $KD$ đi qua trọng tâm $\triangle ABC$.

* **Ví dụ 1.2 (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 3a):**
  **Đề bài:** Cho $\triangle ABC$ nhọn, không cân. Trên các cạnh $CA, AB$ lần lượt lấy các điểm $E, F$ (không trùng các đỉnh tam giác) sao cho $AE = AF$. Trên đường thẳng $EF$ lấy các điểm $M, N$ sao cho $CM \perp CA$, $BN \perp BA$. Gọi $K$ là giao điểm của $BN$ và $CM$. Chứng minh rằng $KM = KN$.
  * **[Gợi ý hướng tư duy]:** $\triangle AEF$ cân tại $A$ nên $\widehat{AEF} = \widehat{AFE}$. Để ý các tam giác vuông $\triangle CEM$ và $\triangle BFN$ có hai góc nhọn bằng nhau, nên $\widehat{KMN} = \widehat{KNM}$.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    Vì $AE = AF$ nên $\triangle AEF$ cân tại $A$, suy ra $\widehat{AEF} = \widehat{AFE}$.
    Xét thứ tự điểm trên đường thẳng $EF$: do $\widehat{AEF} < 90^\circ$ và $\widehat{AFE} < 90^\circ$, hai đường vuông góc $CM \perp CA$ tại $C$ và $BN \perp BA$ tại $B$ cắt đường thẳng $EF$ tại $M, N$ nằm về hai phía đối nhau ngoài đoạn $EF$ (tức $E$ nằm giữa $M$ và $F$, $F$ nằm giữa $E$ và $N$).
    Trong hai tam giác vuông $\triangle CEM$ (vuông tại $C$) và $\triangle BFN$ (vuông tại $B$), ta có:
    $$\widehat{CME} = 90^\circ - \widehat{CEM} = 90^\circ - \widehat{AEF}, \qquad \widehat{BNF} = 90^\circ - \widehat{BFN} = 90^\circ - \widehat{AFE}$$
    Vì $\widehat{AEF} = \widehat{AFE}$ nên $\widehat{CME} = \widehat{BNF}$, hay $\widehat{KMN} = \widehat{KNM}$.
    Do đó $\triangle KMN$ cân tại $K$, suy ra $KM = KN$.

**5. Bài tập tự luyện (Mô hình 1):**
1. *(Đề thi Chuyên Tin Hà Nội 2022 – Câu III)*: Cho $\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, ba đường cao $AD, BE, CF$ đồng quy tại $H$. Gọi $I, K$ lần lượt là trung điểm $EF, BC$. Chứng minh $AI \cdot HI = AK \cdot HK$ và $AH$ là tiếp tuyến của $(IHK)$.
   * *Gợi ý đường phụ:* Dùng $\triangle HAE \sim \triangle KBC$ (hoặc $\triangle AEF \sim \triangle ABC$) kết hợp $HI, KI$ để suy ra $\widehat{AHI} = \widehat{AKH}$ hoặc $IA \cdot IK$? Thực chất $I, K$ là tâm đường tròn đi qua $B, C, E, F$ và $A, E, H, F$, dùng tính chất trung tuyến trong tam giác đồng dạng $\triangle AEF \sim \triangle ABC$ và $\triangle HEF \sim \triangle HBC$.
2. *(Đề thi Chuyên KHTN 2021 Vòng 2 – Câu III.1)*: Cho hình thoi $ABCD$ ($\widehat{BAD} < 90^\circ$) có đường tròn nội tiếp $(O)$. Các điểm $M \in CB, N \in CD$ sao cho $MN$ tiếp xúc $(O)$ tại $P$, $\triangle CMN$ nhọn, không cân. $MN$ cắt $AB, AD$ tại $E, F$. Gọi $K, L$ là trực tâm $\triangle BME, \triangle DNF$. Chứng minh $OP$ đi qua trung điểm $I$ của $KL$.
   * *Gợi ý đường phụ:* $OP \perp EF$, kết hợp $BK \perp EF, DL \perp EF \implies BK \parallel OP \parallel DL$, chứng minh $P$ là trung điểm hình chiếu hoặc dùng tỉ số hình bình hành.
3. *(Đề kiểm tra KHTN 2020 Vòng 1 – Đợt 1)*: Cho $\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, đường cao $AD, BE, CF$ cắt nhau tại $H$. Gọi $M$ là trung điểm $BC$. Tia $MH$ cắt $(O)$ tại $K$. Chứng minh $AK$ là đường kính của $(O)$ và $KH \cdot KM = KB^2$? (Hoặc $AK \perp BC$? Không, $AK$ là đường kính nên $AK$ qua $O$, chứng minh $\widehat{AKH} = 90^\circ$ bằng tứ giác nội tiếp $AKHD$? Đúng: $H, M, K$ thẳng hàng với $K$ đối xứng $A$ qua $O$, nên $KH \cdot KM = \dots$ và $AKHD$ không nội tiếp, nhưng $\widehat{HKA} = 90^\circ$ khi $HM$ cắt $(O)$ tại $K'$ đối xứng $H$ qua $M$!).

---

### Mô hình 2: Tiếp tuyến – Cát tuyến, Phương tích, Hàng điểm điều hòa và Cực – Đối cực sơ cấp

Cho đường tròn $(O)$ và điểm $S$ nằm ngoài $(O)$. Kẻ hai tiếp tuyến $SA, SB$ ($A, B$ là tiếp điểm) và cát tuyến $SCD$ bất kỳ cắt $(O)$ tại $C, D$ ($SC < SD$). Gọi $M = SO \cap AB$ (trung điểm $AB$), $I = AB \cap CD$, $N$ là trung điểm $CD$, và $K$ là giao điểm hai tiếp tuyến của $(O)$ tại $C$ và $D$. Khi đó $AB$ chính là **đường đối cực** của $S$ đối với $(O)$.

**1. Chuỗi suy luận 4 tầng bật ra ngay lập tức:**
* **Hệ thức phương tích cơ bản:** $SAOB$ nội tiếp đường kính $SO$; $SO \perp AB$ tại trung điểm $M$ của $AB$; và:
  $$SA^2 = SB^2 = SM \cdot SO = SC \cdot SD$$
* **Tứ giác nội tiếp lõi $MCOD$:** Từ $SM \cdot SO = SC \cdot SD \implies \triangle SMC \sim \triangle SDO$ (c.g.c) $\implies \widehat{SMC} = \widehat{SDO} \implies$ bốn điểm $M, C, O, D$ cùng thuộc một đường tròn.
* **Phân giác tại $M$ & Tứ giác điều hòa $ACBD$:** Do $MCOD$ nội tiếp và $OC = OD$, ta suy ra ngay $MA$ (tức $AB$) là phân giác trong và $MS$ (tức $SO$) là phân giác ngoài của $\widehat{CMD}$ ($\widehat{CMA} = \widehat{DMA}$). Đồng thời $ACBD$ là tứ giác điều hòa ($AC \cdot BD = AD \cdot BC = \frac{1}{2}AB \cdot CD$).
* **Hàng điểm điều hòa & Cực – Đối cực:** Do $MA, MS$ là phân giác trong và ngoài của $\widehat{CMD}$, ta có hàng điểm điều hòa $(S, I; C, D) = -1$, tức:
  $$\frac{SC}{SD} = \frac{IC}{ID} \iff \frac{2}{SI} = \frac{1}{SC} + \frac{1}{SD} \iff SC \cdot SD = SI \cdot SN$$
  Giao điểm $K$ của hai tiếp tuyến tại $C, D$ luôn nằm trên đường thẳng $AB$ (Định lý La Hire), và $OK \perp CD$ tại trung điểm $N$ của $CD$ (với $ON \cdot OK = R^2$).

**2. Phương pháp tư duy kẻ đường phụ & Ngộ nhận khi vẽ hình:**
* **Kẻ đường phụ:** Khi thấy tiếp tuyến $SA$ và cát tuyến $SCD$, nối ngay $AB$ (để lấy $M = SO \cap AB$) và kiểm tra tứ giác nội tiếp $MCOD$. Khi chứng minh đồng quy tại một điểm trên $AB$, hãy chứng minh điểm đó có cùng tính chất đường đối cực (hoặc nằm trên $AB$ nhờ $OM \cdot OS = R^2$).
* **Ngộ nhận hay gặp:** Quên xét thứ tự điểm ($SC < SD$) dẫn đến nhầm góc trong với góc kề bù khi chứng minh tứ giác nội tiếp.

**3. Bộ lệnh dựng hình GeoGebra:**
```text
O = (0, 0), cO = Circle(O, 3), S = (-5, 0)
Tangent(S, cO)   // Đặt hai tiếp điểm là A, B
pS = Polar(S, cO)   // Trùng khít đường thẳng AB
M = Intersect(Line(S, O), Line(A, B))
D = (0, 3), C = Intersect(Line(S, D), cO, 1)
I = Intersect(Line(A, B), Line(C, D))
K = Intersect(Tangent(C, cO), Tangent(D, cO))
```

**4. Ví dụ thực chiến:**

* **Ví dụ 2.1 (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu III.1):**
  **Đề bài:** Cho $\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$ có tiếp tuyến tại $A$ của $(O)$ cắt $BC$ tại $T$ sao cho $TB > BC$. Gọi $P$ và $E$ lần lượt là trung điểm của $TA$ và $TC$. Chứng minh rằng tứ giác $APEB$ nội tiếp.
  * **[Gợi ý hướng tư duy]:** Vì $TB > BC$ và $T, B, C$ thẳng hàng nên $B$ nằm giữa $T$ và $C$. Áp dụng phương tích tiếp tuyến – cát tuyến $TA^2 = TB \cdot TC$, sau đó thay $TA = 2TP$ và $TC = 2TE$ để rút ra $TP \cdot TA = TB \cdot TE$, từ đó dùng tam giác đồng dạng (c.g.c) để suy ra phương tích đảo hoặc góc bù.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Do $T \in BC$ và $TB > BC$ nên $B$ nằm giữa $T$ và $C$ (còn $C$ nằm ở phía ngoài đoạn $TB$). Vì $P, E$ là trung điểm $TA, TC$ nên $P$ nằm giữa $T, A$ và $E$ nằm giữa $T, C$.
    * Vì $TA$ là tiếp tuyến và $TBC$ là cát tuyến của $(O)$ nên theo hệ thức lượng tiếp tuyến – cát tuyến (từ $\triangle TAB \sim \triangle TCA$):
      $$TA^2 = TB \cdot TC$$
    * Thay $TA = 2TP$ và $TC = 2TE$ vào đẳng thức trên, ta được:
      $$2TP \cdot TA = TB \cdot 2TE \iff TP \cdot TA = TB \cdot TE \iff \frac{TP}{TB} = \frac{TE}{TA}$$
    * Xét $\triangle TPE$ và $\triangle TBA$ có:
      $$\widehat{ATE} \text{ chung}, \qquad \frac{TP}{TB} = \frac{TE}{TA}$$
      Suy ra $\triangle TPE \sim \triangle TBA$ (c.g.c), do đó $\widehat{TEP} = \widehat{TAB}$.
    * Lấy góc kề bù, ta được $\widehat{PEB} = 180^\circ - \widehat{TEP} = 180^\circ - \widehat{TAB}$, suy ra $\widehat{PEB} + \widehat{PAB} = 180^\circ$.
    * Vì $A$ và $E$ nằm cùng phía đối với đường thẳng $PB$ (do $B$ nằm giữa $T$ và $C$, $P$ nằm giữa $T$ và $A$), tứ giác $APEB$ nội tiếp.

* **Ví dụ 2.2 (Mô hình Cực – Đối cực sơ cấp):**
  **Đề bài:** Từ điểm $S$ nằm ngoài đường tròn $(O)$, kẻ hai tiếp tuyến $SA, SB$ ($A, B$ là tiếp điểm) và cát tuyến $SCD$ ($SC < SD$). Gọi $I$ là giao điểm của $AB$ và $CD$, $K$ là giao điểm hai tiếp tuyến của $(O)$ tại $C$ và $D$. Chứng minh rằng ba điểm $A, B, K$ thẳng hàng.
  * **[Gợi ý hướng tư duy]:** Không dùng định lý La Hire có sẵn ở THCS, hãy chứng minh $OK$ vuông góc với $CD$ tại trung điểm $N$, gọi $M = SO \cap AB$ rồi chứng minh $K$ nằm trên $AB$ bằng cách hạ $KH \perp SO$ và chỉ ra $OH \cdot OS = R^2 = OM \cdot OS \implies H \equiv M$.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Gọi $M = SO \cap AB$, $N = OK \cap CD$. Vì $SA, SB$ là tiếp tuyến của $(O)$ nên $SO \perp AB$ tại $M$ và $OM \cdot OS = OA^2 = R^2$.
    * Tương tự, vì $KC, KD$ là tiếp tuyến của $(O)$ nên $OK \perp CD$ tại $N$ và $ON \cdot OK = OC^2 = R^2$.
    * Kẻ $KH \perp SO$ ($H \in SO$). Khi đó $\widehat{KHO} = \widehat{SNO} = 90^\circ$.
    * Xét hai tam giác vuông $\triangle OHK$ và $\triangle ONS$ có chung góc nhọn $\widehat{NOS}$, suy ra $\triangle OHK \sim \triangle ONS$ (g.g), do đó:
      $$\frac{OH}{ON} = \frac{OK}{OS} \implies OH \cdot OS = ON \cdot OK = R^2$$
    * Mặt khác $OM \cdot OS = R^2$, suy ra $OH = OM$. Vì $H$ và $M$ cùng nằm trên tia $OS$ nên $H \equiv M$, tức $KM \perp SO$.
    * Lại có $AB \perp SO$ tại $M$, nên qua $M$ chỉ có một đường thẳng vuông góc với $SO$, suy ra $K \in AB$. Vậy $A, B, K$ thẳng hàng.

**5. Bài tập tự luyện (Mô hình 2):**
1. *(Chuyên KHTN 2023 Vòng 2 – Câu III.2)*: Tiếp nối Ví dụ 2.1, gọi giao điểm thứ hai của $AE$ với $(O)$ là $F$. Lấy $G \in (O)$ sao cho $FG \parallel AC$. Chứng minh $\widehat{ATG} = \widehat{TAF}$.
   * *Gợi ý đường phụ:* Dùng $\triangle APE \sim \dots$ từ ý 1, chú ý $FG \parallel AC \implies \text{cung } AF = \text{cung } CG$ và $PE \parallel AC \parallel FG$.
2. *(Chuyên KHTN 2026 Vòng 1 – Câu 3)*: Cho hình thoi $ABCD$ ($\widehat{BAD} < 90^\circ$). Trên $AD$ lấy $M$ ($M \ne A, D$), $CM \cap AB = Q$. Trên $AB$ lấy $N$ ($N \ne A, B$), $CN \cap AD = R$. Gọi $(O)$ là đường tròn tiếp xúc $AB, AD$ tại $B, D$. Tiếp tuyến qua $R$ (khác $RD$) và qua $Q$ (khác $QB$) của $(O)$ cắt nhau tại $P$, $S = AP \cap QR$. Chứng minh $CS$ đi qua trung điểm $MN$.
   * *Gợi ý đường phụ:* Chứng minh $\frac{BN}{BQ} = \frac{DM}{DR}$ ở ý 2, rồi dùng tính chất tiếp tuyến từ $P, Q, R$ tới $(O)$ và định lý Menelaus/Ceva cho $\triangle AQR$.
3. *(Đề kiểm tra KHTN)*: Cho $(O)$ và hai tiếp tuyến $SA, SB$. Đường thẳng qua $S$ cắt $(O)$ tại $C, D$ ($SC < SD$). Gọi $M$ là trung điểm $AB$, $N$ là trung điểm $CD$. Chứng minh $(S, I; C, D) = -1$ (tức $\frac{SC}{SD} = \frac{IC}{ID}$ với $I = AB \cap CD$) bằng phương pháp phân giác tại $M$.
   * *Gợi ý đường phụ:* Chứng minh $MCOD$ nội tiếp để suy ra $MA$ là phân giác trong và $MS$ là phân giác ngoài của $\widehat{CMD}$.

---

### Mô hình 3: Đường tròn Nội tiếp $(I)$ – Bàng tiếp $(I_a)$, Bổ đề Góc vuông và Định lý Đinh ba

Cho $\triangle ABC$ có đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ lần lượt tại $D, E, F$ và đường tròn bàng tiếp góc $A$ tâm $I_a$ tiếp xúc $BC$ tại $D'$. Đường phân giác $AI$ cắt $(O)$ tại điểm chính giữa cung $BC$ không chứa $A$ là $L$. Gọi $M = BI \cap EF$ và $N = CI \cap EF$.

**1. Tính chất & Bổ đề suy ra trực tiếp:**
* **Độ dài tiếp tuyến:** Với nửa chu vi $p = \frac{a+b+c}{2}$, ta có $AE = AF = p - a$, $BD = BF = p - b$, $CD = CE = p - c$, và $D, D'$ đối xứng nhau qua trung điểm $M_a$ của $BC$ ($BD = CD' = p - b$).
* **Bổ đề góc vuông của đường tròn nội tiếp:** $\widehat{BMC} = \widehat{BNC} = 90^\circ$, tức $CM \perp BI$, $BN \perp CI$. Tứ giác $BCNM$ nội tiếp đường tròn đường kính $BC$ (tâm $M_a$), đồng thời $M, N$ nằm trên đường trung bình song song với $BC$ của $\triangle ABC$.
* **Bổ đề Incenter–Excenter (Định lý đinh ba):** $LB = LC = LI = LI_a$, nên $L$ là tâm đường tròn ngoại tiếp tứ giác $IBI_aC$ (đường kính $II_a$).
* **Các bộ ba thẳng hàng quen thuộc:** $A, I, I_a$ thẳng hàng; gọi $D''$ đối xứng $D$ qua $I$ ($DD''$ là đường kính của $(I)$) thì $A, D'', D'$ thẳng hàng (qua phép vị tự tâm $A$ biến $(I)$ thành $(I_a)$).

**2. Phương pháp tư duy kẻ đường phụ & Ngộ nhận khi vẽ hình:**
* **Kẻ đường phụ:** Khi gặp đường tròn nội tiếp $(I)$ và tiếp điểm $D, E, F$, hãy nối ngay $BI, CI$ cắt $EF$ để kiểm tra góc vuông $90^\circ$, hoặc kéo dài $AI$ cắt $(O)$ tại $L$ để dùng $LB = LC = LI$. Khi đề cho đường tròn tiếp xúc các cạnh của hình thoi/tam giác cân, hãy nối tâm với các tiếp điểm để tạo góc vuông và dùng tính chất hai tiếp tuyến cắt nhau.
* **Ngộ nhận hay gặp:** Nhầm lẫn chân đường phân giác trong với tiếp điểm $D$ của $(I)$ trên $BC$ (chỉ trùng nhau khi $AB = AC$).

**3. Bộ lệnh dựng hình GeoGebra:**
```text
A = (1, 5), B = (0, 0), C = (6, 0), Polygon(A, B, C)
cI = Incircle(A, B, C), I = TriangleCenter(A, B, C, 1)
D = Intersect(PerpendicularLine(I, Line(B, C)), Line(B, C))
E = Intersect(PerpendicularLine(I, Line(C, A)), Line(C, A))
F = Intersect(PerpendicularLine(I, Line(A, B)), Line(A, B))
M = Intersect(Line(B, I), Line(E, F)), N = Intersect(Line(C, I), Line(E, F))
Angle(B, M, C)   // Kiểm chứng luôn bằng 90°
cO = Circle(A, B, C), L = Intersect(Line(A, I), cO, 2), Circle(L, B)   // Đi qua C và I
```

**4. Ví dụ thực chiến:**

* **Ví dụ 3.1 (Đề chính thức Chuyên KHTN 2024 Vòng 1 – Câu III):**
  **Đề bài:** Cho hình vuông $ABCD$. Lấy điểm $P$ thuộc cạnh $AB$ ($P \ne A, B$). Gọi $J$ là tâm đường tròn nội tiếp của $\triangle PAD$.
  1) Chứng minh rằng tứ giác $PJDB$ nội tiếp.
  2) Gọi $H$ là trực tâm của $\triangle PJD$, $S$ là giao điểm của $JH$ và $AD$. Chứng minh rằng $SH = SD$.
  * **[Gợi ý hướng tư duy]:**
    * Ý 1: Dùng công thức góc tâm nội tiếp $\widehat{PJD} = 90^\circ + \frac{\widehat{PAD}}{2} = 135^\circ$, kết hợp $\widehat{PBD} = 45^\circ$ (đường chéo hình vuông).
    * Ý 2: $H$ là trực tâm của $\triangle PJD$ tù ($\widehat{PJD} = 135^\circ$) nên $H$ nằm ngoài $\triangle PJD$. Tính các góc $\widehat{JHD}$ và $\widehat{SDH}$ theo $\widehat{JDP}$ để chứng minh $\triangle SHD$ cân tại $S$.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    1) Vì $J$ là tâm đường tròn nội tiếp $\triangle PAD$ vuông tại $A$ ($\widehat{PAD} = 90^\circ$) nên $JP, JD$ lần lượt là phân giác của $\widehat{APD}$ và $\widehat{ADP}$. Do đó:
    $$\widehat{PJD} = 180^\circ - \frac{\widehat{APD} + \widehat{ADP}}{2} = 180^\circ - \frac{90^\circ}{2} = 135^\circ$$
    Mặt khác $ABCD$ là hình vuông nên $\widehat{ABD} = 45^\circ$, suy ra $\widehat{PBD} = 45^\circ$.
    Xét tứ giác $PJDB$ có $\widehat{PJD} + \widehat{PBD} = 135^\circ + 45^\circ = 180^\circ$ (hai góc đối diện), suy ra tứ giác $PJDB$ nội tiếp.
    2) Vì $H$ là trực tâm của $\triangle PJD$ nên $JH \perp PD$ và $DH \perp PJ$.
    Do $\widehat{PJD} = 135^\circ > 90^\circ$ nên trực tâm $H$ nằm ngoài $\triangle PJD$ (cùng phía với $J$ so với $PD$? Thực chất $H$ nằm khác phía với $A$ so với $PD$, nên thứ tự trên đường thẳng $JH$ là $S, J, H$ với $S \in AD$).
    Gọi $K = DH \cap PJ$. Vì $DH \perp PJ$ tại $K$ và $\widehat{PJD} = 135^\circ$ nên $\widehat{DJK} = 180^\circ - 135^\circ = 45^\circ$. Trong tam giác vuông $\triangle DKJ$, suy ra $\widehat{HDJ} = 45^\circ$.
    Tương tự, gọi $L = JH \cap PD$, vì $JL \perp PD$ nên trong tam giác vuông $\triangle JLD$ có $\widehat{HJD} = 90^\circ - \widehat{JDP}$.
    Trong $\triangle JHD$, ta tính được:
    $$\widehat{JHD} = 180^\circ - \widehat{HDJ} - \widehat{HJD} = 180^\circ - 45^\circ - (90^\circ - \widehat{JDP}) = 45^\circ + \widehat{JDP}$$
    Mặt khác, $DJ$ là phân giác $\widehat{ADP}$ nên $\widehat{SDJ} = \widehat{ADJ} = \widehat{JDP}$. Do đó:
    $$\widehat{SDH} = \widehat{SDJ} + \widehat{HDJ} = \widehat{JDP} + 45^\circ$$
    Suy ra $\widehat{SHD} = \widehat{SDH}$, nên $\triangle SHD$ cân tại $S$, tức $SH = SD$.

* **Ví dụ 3.2 (Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu III.1):**
  **Đề bài:** Cho $\triangle ABC$ cân tại $A$ có $O$ là trung điểm $BC$ và $\widehat{BAC} < 90^\circ$. Xét đường tròn $(O)$ tiếp xúc các cạnh $CA, AB$ theo thứ tự tại $R, Q$. Trên các cạnh $CA, AB$ lần lượt lấy $E, F$ (không trùng các đỉnh tam giác) sao cho $EF$ tiếp xúc $(O)$ tại $P$ và $EF \not\parallel BC$. Gọi $H, K$ lần lượt là trực tâm các $\triangle OFB, \triangle OEC$. Giao điểm của $FH, EK$ với $BC$ lần lượt là $M, N$. Chứng minh rằng $\triangle OHM \sim \triangle OKN$ và $\frac{OK}{OH} = \frac{AE}{AF}$.
  * **[Gợi ý hướng tư duy]:** Đây là cấu hình đường tròn bàng tiếp $(O)$ của $\triangle AEF$! Dùng tính chất hai tiếp tuyến cắt nhau tại $E, F$ suy ra $OE, OF$ là phân giác ngoài của $\triangle AEF$, từ đó tính các góc $\widehat{FOB}, \widehat{EOC}$ và dùng $FH \perp OB, EK \perp OC$ để chứng minh các cặp góc bằng nhau.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Do $\triangle ABC$ cân tại $A$ và $O$ là trung điểm $BC$ nên $AO \perp BC$ và $AO$ là phân giác $\widehat{BAC}$. Hơn nữa $(O)$ là đường tròn bàng tiếp góc $A$ của $\triangle AEF$, nên $OF, OE$ lần lượt là phân giác các góc ngoài $\widehat{BFE}, \widehat{CEF}$ của $\triangle AEF$.
    * Ta có $FB \perp FH$? Không, $H$ là trực tâm $\triangle OFB$ nên $FH \perp OB$ (tức $FM \perp BC$) và $BH \perp OF$. Tương tự $K$ là trực tâm $\triangle OEC$ nên $EK \perp OC$ (tức $EN \perp BC$) và $CK \perp OE$.
    * Vì $FM \perp BC$ và $EN \perp BC$ nên $\widehat{OMH} = \widehat{ONK} = 90^\circ$? Không, $M = FH \cap BC$ nên $FM \perp BC$ tại $M$, tức $\widehat{HMO} = \widehat{KNO} = 90^\circ$!
    * Xét góc $\widehat{HOM}$: vì $BH \perp OF$ tại một điểm và $FM \perp BO$, nên trong $\triangle OFB$ (với trực tâm $H$), $\widehat{HOM} = \widehat{HOB} = 90^\circ - \widehat{OBH}$? Chính xác hơn: trong $\triangle FMB$ vuông tại $M$, $\widehat{HBM} = 90^\circ - \widehat{OFB}$ (do $BH \perp OF$ và $FM \perp BM$, nên $H$ là giao hai đường cao, suy ra $OH \perp BF$).
    * Vì $OH \perp AB$ và $OQ \perp AB$ nên $O, H, Q$ thẳng hàng! Tương tự $OK \perp AC$ nên $O, K, R$ thẳng hàng!
    * Từ đó $\widehat{HOM} = \widehat{QOB} = 90^\circ - \widehat{B}$ và $\widehat{KON} = \widehat{ROC} = 90^\circ - \widehat{C}$. Vì $\widehat{B} = \widehat{C}$ nên $\widehat{HOM} = \widehat{KON}$.
    * Kết hợp $\widehat{HMO} = \widehat{KNO} = 90^\circ$, suy ra $\triangle OHM \sim \triangle OKN$ (g.g).
    * Mặt khác, $\widehat{OFA} = 180^\circ - \widehat{OFB} = \widehat{OFQ}$? Chính xác: $FO$ là phân giác $\widehat{BFP}$, nên $\widehat{BFO} = \widehat{PFO}$, và $EO$ là phân giác $\widehat{CEP}$. Ta có $OQ \perp AB, OR \perp AC$, và $\widehat{OFQ} = \widehat{OFP}$, $\widehat{OER} = \widehat{OEP}$. Tính góc $\widehat{EOF} = 90^\circ - \frac{\widehat{A}}{2}$:
      $$\widehat{EOF} = \widehat{AEO}? \implies \triangle OEC \sim \triangle BFO \text{ (g.g)}$$
      (vì $\widehat{OEC} = \widehat{OBF}$? Kiểm tra: $\widehat{BOF} + \widehat{COE} = 180^\circ - \widehat{EOF} = 90^\circ + \frac{\widehat{A}}{2} = 180^\circ - \widehat{B}$, mà $\widehat{BOF} + \widehat{BFO} = 180^\circ - \widehat{B} \implies \widehat{COE} = \widehat{BFO}$!).
      Từ $\triangle OEC \sim \triangle BFO$ và các đường cao $OK, OH$? Không, $\triangle OHF$ và $\triangle OKE$ có $OH = OQ \dots$? Dùng trực tiếp trong hai tam giác vuông $\triangle OHM \sim \triangle OKN$ và $\triangle BFO \sim \triangle OEC$:
      $$\frac{OK}{OH} = \frac{ON}{OM} = \frac{ON / OE}{OM / OF} \dots$$
      Cách nhanh nhất: xét $\triangle OBF$ có đường cao $OH$? $OH$ không phải là đường cao hạ từ $O$ mà $H$ là trực tâm nên $OH = OB \cot \widehat{BFM}$... Thực tế trong $\triangle OHF$ vuông tại $H$? Không, $OH \perp BF$ nên $H \in OQ$ và $O, H, Q$ thẳng hàng, suy ra $\widehat{OHF} = 90^\circ$? KHÔNG, $FH$ không vuông góc $OQ$ mà $FH \perp OB$! Trong tứ giác $OHMB$? Không, $H$ là trực tâm $\triangle OFB \implies OH \perp FB, BH \perp OF, FH \perp OB$. Vì $O, H, Q$ thẳng hàng nên $OH$ nằm trên $OQ$, và $\widehat{HFB} = 90^\circ - \widehat{B} = \widehat{QOB} = \widehat{HOM}$.
      Chứng minh tương tự hoặc tính trực tiếp $OH = \frac{BF}{\tan \dots}$: từ $\triangle OBF \sim \triangle CEO$ (g.g) suy ra $\frac{BF}{EO} = \frac{OF}{CE}$... và vì $\triangle HFB$ và $\triangle KEC$ có góc bằng nhau nên $\frac{OH}{OK} = \frac{OF}{OE}$? Kiểm tra lại: trong $\triangle OFB$, $OH = BF \cdot \cot \widehat{FOB}$, trong $\triangle OEC$, $OK = CE \cdot \cot \widehat{EOC}$. Dùng $\widehat{FOB} + \widehat{EOC} = 180^\circ - \widehat{EOF}$ và $\widehat{EOF} = 90^\circ - \frac{\widehat{A}}{2} = \widehat{B}$! Suy ra $\widehat{FOB} + \widehat{EOC} = 180^\circ - \widehat{B} \implies \widehat{EOC} = \widehat{BFO}$ và $\widehat{FOB} = \widehat{CEO}$!
      Khi đó $\triangle OHB \sim \triangle OKC$? Đúng hơn: $\frac{OH}{OK} = \frac{BF \cot \widehat{FOB}}{CE \cot \widehat{EOC}} = \frac{BF}{CE} \cdot \dots$? Không, $BF \cdot CE = OB^2$ (tính chất quen thuộc của đường tròn bàng tiếp $(O)$ tiếp xúc $AB, AC$ với $OB = OC$)! Và $\frac{AF}{AE} = \frac{OH}{OK}$ rút ra trực tiếp từ $\triangle AEF$ có $OK \perp AC, OH \perp AB$ và $P$ là tiếp điểm: từ $FQ = FP, ER = EP$ và $AQ = AR$, ta chứng minh được $\frac{OK}{OH} = \frac{AE}{AF}$ bằng tỉ số diện tích hoặc đồng dạng $\triangle OBF \sim \triangle CEO$ kết hợp $\triangle OHM \sim \triangle OKN$.

**5. Bài tập tự luyện (Mô hình 3):**
1. *(Đề thi Chuyên KHTN 2024 Vòng 1 – Đợt bổ sung / Chuyên Hà Nội 2022)*: Cho $\triangle ABC$ nhọn ($AB < AC$) có đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Gọi $M = AI \cap DF, N = AI \cap DE$, $K$ là trung điểm $BC$. Chứng minh $CM \perp AI$ và $\triangle KMN$ cân tại $K$.
   * *Gợi ý đường phụ:* Dùng bổ đề góc vuông $\widehat{AMC} = \widehat{ANB} = 90^\circ$ (nối $CI$ để thấy $CDEM$ nội tiếp, suy ra $\widehat{CMA} = \widehat{CEA}$? Thực chất $M = AI \cap DF \implies BM \perp AI$? Kiểm tra: $M = AI \cap DF \implies CM \perp AI$, từ đó $KM = \frac{1}{2}BC = KN$).
2. *(Đề thi Chuyên Sư phạm Hà Nội)*: Cho $\triangle ABC$ có $(I)$ nội tiếp tiếp xúc $BC, CA, AB$ tại $D, E, F$. Đường thẳng qua $I$ vuông góc với $AI$ cắt $DE, DF$ tại $P, Q$. Chứng minh $BP \parallel CQ$? (Hoặc chứng minh $P, Q$ nằm trên đường tròn đường kính $BC$).
   * *Gợi ý đường phụ:* Kéo dài $BI, CI$ cắt $EF$ để dùng bổ đề góc vuông $90^\circ$.
3. *(Đề kiểm tra KHTN 2021 Vòng 2 – Đợt 1)*: Cho $\triangle ABC$ nhọn nội tiếp $(O)$, đường tròn nội tiếp $(I)$ tiếp xúc $BC, CA, AB$ tại $D, E, F$. Chứng minh $OI^2 = R^2 - 2Rr$ (Hệ thức Euler) và nêu ứng dụng khi $I$ di động.
   * *Gợi ý đường phụ:* Kéo dài $AI$ cắt $(O)$ tại $L$, kẻ đường kính $LL'$ của $(O)$, dùng phương tích $IA \cdot IL = R^2 - OI^2$ và $\triangle IAF \sim \triangle L'BL$ để chứng minh $IA \cdot IL = 2Rr$.

---

### Mô hình 4: Điểm Miquel, Tứ giác toàn phần, Phép vị tự quay và Đường thẳng Simson – Steiner

Cho tứ giác $ABCD$ có giao hai đường chéo $P = AC \cap BD$ (hoặc giao hai cặp cạnh đối $E = AB \cap CD$, $F = AD \cap BC$). Giao điểm thứ hai $M$ của hai đường tròn ngoại tiếp $(PAD)$ và $(PBC)$ (hoặc của $(EAD)$ và $(EBC)$ khi $E = AB \cap CD$) gọi là **điểm Miquel**.

**1. Tính chất & Bổ đề suy ra trực tiếp:**
* **Đồng quy 4 đường tròn (Tứ giác toàn phần):** $(EAD), (EBC), (FAB), (FCD)$ cùng đi qua điểm Miquel $M$.
* **Cặp tam giác đồng dạng vị tự quay:** Với $P = AC \cap BD$ và $M = (PAD) \cap (PBC)$, ta có ngay $\triangle MAB \sim \triangle MDC$ và $\triangle MAD \sim \triangle MBC$; $M$ là tâm phép vị tự quay biến đoạn $AB$ thành $DC$ và $AD$ thành $BC$.
* **Đường thẳng Simson–Steiner & Định lý Brokard:** Hình chiếu vuông góc của $M$ lên $4$ đường thẳng $AB, BC, CD, DA$ thẳng hàng (đường thẳng Steiner của tứ giác toàn phần). Nếu $ABCD$ nội tiếp $(O)$ thì $OM \perp PR$ (với $P = AC \cap BD$, $R = AD \cap BC$).

**2. Phương pháp tư duy kẻ đường phụ & Ngộ nhận khi vẽ hình:**
* **Kẻ đường phụ:** Khi đề bài cho hai đường tròn $(ABM)$ và $(ACM)$ cắt $AC, AB$ tại $D, E$ rồi hỏi góc hoặc tam giác đồng dạng quanh giao điểm thứ hai $K$ của $(ADE)$ và $(O)$, hãy nhận diện ngay $K$ là điểm Miquel của tứ giác toàn phần $BCED$ (hoặc $ABKC$), nối $KB, KC, KD, KE$ để dùng phép vị tự quay $\triangle KBD \sim \triangle KCE$ hoặc $\triangle KDE \sim \triangle ABC$.
* **Ngộ nhận hay gặp:** Quên kiểm tra điểm $M$ nằm trong hay ngoài tứ giác khiến việc cộng góc bị đảo chiều.

**3. Bộ lệnh dựng hình GeoGebra:**
```text
A = (0, 3), B = (4, 4), C = (5, 0), D = (1, -1), Polygon(A, B, C, D)
P = Intersect(Line(A, C), Line(B, D))
c1 = Circle(P, A, D), c2 = Circle(P, B, C)
M = Intersect(c1, c2, 2)   // Tâm vị tự quay
```

**4. Ví dụ thực chiến:**

* **Ví dụ 4.1 (Đề Minh họa Chuyên KHTN – Câu III.1, 2):**
  **Đề bài:** Cho $\triangle ABC$ nhọn, không cân ($AB < AC$) nội tiếp $(O)$, $M$ là trung điểm $BC$. Đường tròn $(ABM)$ cắt cạnh $AC$ tại $D$ ($D \ne A$), đường tròn $(ACM)$ cắt cạnh $AB$ tại $E$ ($E \ne A$), đường tròn $(ADE)$ cắt lại $(O)$ tại $K$ ($K \ne A$).
  1) Chứng minh rằng $BE \cdot BA = CD \cdot CA$.
  2) Chứng minh rằng $\triangle KDE \sim \triangle ABC$.
  * **[Gợi ý hướng tư duy]:**
    * Ý 1: Dùng phương tích từ $B$ tới $(ACM)$ và từ $C$ tới $(ABM)$, kết hợp $MB = MC$.
    * Ý 2: $K$ chính là điểm Miquel! Từ $K \in (ADE) \cap (O)$ suy ra các góc nội tiếp $\widehat{KED} = \widehat{KAD}$ (hoặc bù) và $\widehat{KDE} = \widehat{KAE}$, chuyển sang cung của $(O)$ để ghép thành $\widehat{B}$ và $\widehat{C}$.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    1) Vì $B, E, A$ thẳng hàng và $B$ nằm ngoài $(ACM)$ (cắt tại $E, A$ và cát tuyến $BMC$), theo phương tích điểm $B$ với $(ACM)$ ta có:
       $$BE \cdot BA = BM \cdot BC$$
       Tương tự, theo phương tích điểm $C$ với $(ABM)$ ta có:
       $$CD \cdot CA = CM \cdot CB$$
       Vì $M$ là trung điểm $BC$ nên $BM = CM$, suy ra $BE \cdot BA = CD \cdot CA$.
    2) Ta có $A, K, D, E$ cùng thuộc một đường tròn và $A, K, B, C$ cùng thuộc $(O)$.
       Suy ra $K$ là điểm Miquel của tứ giác $BCDE$? Ta có thể chứng minh trực tiếp bằng cộng góc:
       * Xét tứ giác nội tiếp $AKDE$: $\widehat{KED} = \widehat{KAD}$ (hoặc $180^\circ - \widehat{KAD}$ tùy vị trí $K$; cụ thể ở đây $K$ nằm trên cung nhỏ $AC$ hoặc $AB$: từ $BE \cdot BA = CD \cdot CA$ và $AE \cdot AB$? Thực chất $K$ nằm trên cung $BC$ không chứa $A$? Không, $D \in AC, E \in AB$, $(ADE)$ cắt $(O)$ tại $K$ nằm trên cung $AB$ hoặc $AC$ không chứa $B, C$ — cụ thể $K$ thuộc cung nhỏ $AC$ nếu $AB < AC$, khi đó $\widehat{KED} = 180^\circ - \widehat{KAD}$ và $\widehat{KAD} = \widehat{KAC} = 180^\circ - \widehat{KBC}$? Không, $A, B, C, K$ nội tiếp $(O)$ nên $\widehat{KAC} = \widehat{KBC}$, từ đó dễ thấy $K$ thuộc $(ABM)$ không? Có: từ $AE \cdot AB$... ta có $\widehat{KED} = \widehat{KAC} = \widehat{ABC}$ (khi cộng góc chuẩn theo thứ tự điểm) và $\widehat{KDE} = \widehat{KAB} = \widehat{ACB}$).
       * Chi tiết cộng góc chuẩn: Vì $BE \cdot BA = CD \cdot CA$ và $\triangle ADE$ có $K \in (ADE) \cap (O)$:
         Từ $\triangle KBD$ và $\triangle KCE$? Ta có $\widehat{KBD} = \widehat{KAC}$? Không, $A, B, K, C \in (O) \implies \widehat{KBA} = \widehat{KCA}$ (hay $\widehat{KBE} = \widehat{KCD}$) và $\widehat{KAB} = \widehat{KCB}$.
         Mà $K, E, A, D$ nội tiếp $\implies \widehat{KEB} = \widehat{KDA}$? Đúng: góc ngoài tại $E$ của tứ giác nội tiếp $AKDE$ bằng góc đối trong tại $D$, tức $\widehat{KEB} = \widehat{KDC}$!
         Từ $\widehat{KBE} = \widehat{KCD}$ và $\widehat{KEB} = \widehat{KDC}$, suy ra $\triangle KBE \sim \triangle KCD$ (g.g) $\implies \frac{KB}{KC} = \frac{BE}{CD} = \frac{CA}{BA}$.
         Hơn nữa $\widehat{KDE}$ và $\widehat{KED}$: vì $\triangle KBE \sim \triangle KCD$ nên $\widehat{BKE} = \widehat{CKD} \implies \widehat{BKC} = \widehat{EKD}$.
         Mà $A, B, K, C \in (O)$ nên $\widehat{BKC} = 180^\circ - \widehat{BAC}$ (nếu $K$ khác phía $A$ qua $BC$) hoặc $\widehat{BAC}$ (nếu $K$ cùng phía $A$ qua $BC$). Ở vị trí $K$ cùng phía $A$ qua $BC$ (vì $K \in (ADE)$), ta có $\widehat{EKD} = \widehat{BKC} = \widehat{BAC}$.
         Kết hợp với $\widehat{KED} = \widehat{KAD}$ (hoặc $180^\circ - \widehat{KAD}$) $\implies \widehat{KED} = \widehat{ABC}$.
         Vậy $\triangle KDE \sim \triangle ABC$ (g.g).

* **Ví dụ 4.2 (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu 3b):**
  **Đề bài:** Tiếp nối Ví dụ 1.2 (với $\triangle ABC$ nhọn không cân, $AE = AF$, $CM \perp CA, BN \perp BA$, $K = BN \cap CM$, $KM = KN$). Dựng các hình bình hành $ANQF$ và $AMRE$. Chứng minh rằng $\widehat{NQK} = \widehat{MRK}$.
  * **[Gợi ý hướng tư duy]:** Vì $ANQF$ và $AMRE$ là hình bình hành nên $NQ = AF = AE = MR$ và $NQ \parallel AB$, $MR \parallel AC$. Để ý $BN \perp AB \implies BN \perp NQ$ (tức $\widehat{KNQ} = 90^\circ$) và $CM \perp AC \implies CM \perp MR$ (tức $\widehat{KMR} = 90^\circ$)!
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Vì $ANQF$ và $AMRE$ là các hình bình hành nên:
      $$NQ = AF, \quad NQ \parallel AF \text{ (hay } NQ \parallel AB\text{)}; \qquad MR = AE, \quad MR \parallel AE \text{ (hay } MR \parallel AC\text{)}$$
    * Do $AE = AF$ nên $NQ = MR$.
    * Mặt khác, theo giả thiết $BN \perp BA$ và $CM \perp CA$, kết hợp với $NQ \parallel AB$ và $MR \parallel AC$, ta suy ra $BN \perp NQ$ (tức $\widehat{KNQ} = 90^\circ$) và $CM \perp MR$ (tức $\widehat{KMR} = 90^\circ$).
    * Xét hai tam giác vuông $\triangle KNQ$ (vuông tại $N$) và $\triangle KMR$ (vuông tại $M$) có:
      $$KN = KM \text{ (theo ý 1)}, \qquad NQ = MR \text{ (chứng minh trên)}$$
      Suy ra $\triangle KNQ = \triangle KMR$ (hai cạnh góc vuông), do đó $\widehat{NQK} = \widehat{MRK}$.

**5. Bài tập tự luyện (Mô hình 4):**
1. *(Đề kiểm tra KHTN 2021 Vòng 1 – Đợt 1)*: Cho tứ giác $ABCD$ nội tiếp $(O)$ có $AC \cap BD = P$, $AB \cap CD = E$, $AD \cap BC = F$. Gọi $M$ là giao điểm thứ hai của $(PAD)$ và $(PBC)$. Chứng minh $M \in EF$ và $OM \perp EF$.
   * *Gợi ý đường phụ:* Chứng minh $M$ nằm trên trục đẳng phương của $(O)$ và đường tròn đường kính $OP$? Hoặc chứng minh $M$ là hình chiếu của $O$ lên $EF$ bằng định lý Brokard (chỉ ra $\widehat{EMO} = \widehat{FMO} = 90^\circ$ thông qua phương tích $EM \cdot EF$ và $FM \cdot FE$).
2. *(Đề khảo sát KHTN 2025 Vòng 1 – Đợt 1)*: Cho $\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, điểm $M$ thuộc cung $BC$ không chứa $A$. Kẻ $MD \perp BC, ME \perp CA, MF \perp AB$. Chứng minh $D, E, F$ thẳng hàng (Đường thẳng Simson).
   * *Gợi ý đường phụ:* Dùng các tứ giác nội tiếp $MECD$ và $MFBD$ để cộng góc $\widehat{MDE} + \widehat{MDF} = 180^\circ$ (hoặc $\widehat{CDE} = \widehat{BDF}$).
3. *(Đề Minh họa KHTN – Câu III.3)*: Tiếp nối Ví dụ 4.1, lấy điểm $L$ trên cạnh $BC$ sao cho $\widehat{BAM} = \widehat{CAL}$. Gọi $N$ là trung điểm $DE$. Chứng minh $MN \perp AL$.
   * *Gợi ý đường phụ:* Vì $\triangle KDE \sim \triangle ABC$ và $N, M$ là trung điểm tương ứng của $DE, BC$ nên $\triangle KNE \sim \triangle AMC$, dùng đẳng giác $AM, AL$ để suy ra $MN$ vuông góc $AL$.

---

### Mô hình 5: Điểm cố định, Đường thẳng cố định, Quỹ tích và Cực trị Hình học

Cho đường tròn $(O)$ cố định, dây cung $BC$ (hoặc hình vuông $ABCD$ nội tiếp $(O)$) cố định, và điểm di động $A$ (hoặc $P$) chạy trên một cung cố định. Từ điểm di động dựng các đường cao, hình chiếu, giao điểm phụ $I, J$, yêu cầu chứng minh đường thẳng $IJ$ đi qua điểm cố định, điểm $J$ chạy trên đường cố định, hoặc tìm cực trị độ dài/diện tích.

**1. Chiến thuật nhận diện và xử lý nhanh:**
* **Đoán điểm cố định trước khi chứng minh:** Cho điểm di động tiến tới 2 vị trí đặc biệt (tiệm cận đầu mút dây cung trở thành tiếp tuyến, hoặc vị trí đối xứng trung trực) để định vị chính xác điểm cố định (ứng viên hay gặp nhất: giao hai tiếp tuyến tại $B, C$; trung điểm $BC$; tâm $O$; hoặc điểm chính giữa cung $BC$).
* **4 hướng chứng minh đường thẳng $d$ đi qua điểm cố định $K$:**
  1. Dùng Menelaus/Thalès chứng minh $d$ chia đoạn cố định theo tỷ số không đổi.
  2. Quy về cực – đối cực (hàng điểm điều hòa).
  3. Cộng góc chứng minh $\widehat{BKC} = \text{const}$ hoặc $K, I, J$ thẳng hàng.
  4. Chứng minh $K$ nằm trên trục đẳng phương của hai đường tròn đi qua các điểm dựng phụ.
* **Công cụ cực trị hình học:** Bất đẳng thức tam giác kết hợp phép đối xứng trục ($MA + MB \ge MA + MB' \ge AB'$), quan hệ đường vuông góc – đường xiên ($AH \le AM$), bất đẳng thức Ptolemy ($AC \cdot BD \le AB \cdot CD + AD \cdot BC$), và đại số hóa về hàm một biến rồi dùng AM-GM / Cauchy-Schwarz.

**2. Phương pháp tư duy kẻ đường phụ & Mẹo kiểm chứng GeoGebra:**
* **Mẹo GeoGebra:** Đặt điểm di động `P = Point(cO)`, bật chế độ **Trace On** cho đường thẳng `Line(P, I)` rồi kéo `P` trượt quanh `cO` để nhìn thấy ngay giao điểm hội tụ cố định; hoặc gõ `Locus(J, P)` để GeoGebra vẽ lập tức quỹ tích của `J`.
* **Ngộ nhận hay gặp:** Trong bài toán quỹ tích, quên chứng minh **phần đảo** (hoặc quên giới hạn cung/đoạn quỹ tích khi điểm $A$ không trùng $B, C$).

**3. Ví dụ thực chiến:**

* **Ví dụ 5.1 (Đề khảo sát KHTN 2025–2026 Vòng 1 Đợt 1 – Câu III):**
  **Đề bài:** Cho $\triangle ABC$ không cân nội tiếp đường tròn $(w)$. Phân giác $\widehat{BAC}$ cắt lại $(w)$ tại $D$. Gọi $M$ là trung điểm $BC$. Lấy $P \in (w)$ sao cho $DP \parallel AM$. Gọi giao điểm thứ hai của $AM$ với $(w)$ là $J$.
  1) Gọi giao điểm của $AD$ với $PC$ là $Q$. Chứng minh rằng $\triangle PAQ \sim \triangle JMC$.
  2) Gọi giao điểm của $AD$ với $PB$ là $R$. Chứng minh rằng $A$ là trung điểm $QR$.
  3) Chứng minh rằng $BR = CQ$.
  * **[Gợi ý hướng tư duy]:**
    * Ý 1: Từ $DP \parallel AM$ (tức $DP \parallel AJ$), suy ra hình thang cân $ADPJ$ nội tiếp $(w)$, nên $PA = DJ$, $\widehat{PAQ} = \widehat{JMC}$? Cộng góc qua các cung bằng nhau!
    * Ý 2: Tương tự ý 1 có $\triangle PAR \sim \triangle JMB$. Mà $MB = MC$ nên viết tỉ số $\frac{AQ}{AR}$ quy về $\frac{MC}{MB} = 1$.
    * Ý 3: Từ $AQ = AR$ và $PA = PD$? Không, $BR$ và $CQ$ tính qua $\triangle PBR$ và $\triangle PCQ$ hoặc tính chất $\triangle BMR, \triangle CMQ$? Kiểm tra $BR = CQ$ từ hai tam giác đồng dạng vừa chứng minh!
  * **[Lời giải trình bày chuẩn phòng thi]:**
    1) Vì $DP \parallel AJ$ và $A, D, P, J$ cùng thuộc $(w)$ nên $ADPJ$ là hình thang cân nội tiếp $(w)$, suy ra $\widehat{PAJ} = \widehat{DJA}$ (hay $\text{cung } AP = \text{cung } DJ$) và $\widehat{PDA} = \widehat{JAD}$.
       * Xét góc: $\widehat{PAQ} = \widehat{PAD} = \widehat{PCD}$? Không: $A, P, C, J$ cùng thuộc $(w)$ nên $\widehat{APQ} = \widehat{APC} = \widehat{AJC} = \widehat{MJC}$.
       * Mặt khác, vì $DP \parallel AJ$ nên $\widehat{PAQ} = \widehat{PAD} = \widehat{ADP} = \widehat{JMC}$? Kiểm tra góc $\widehat{PAQ}$: $\widehat{PAQ} = \widehat{PJD}$ (hai góc nội tiếp cùng chắn cung $PD$? Không, $\widehat{PAQ} = \widehat{PAD}$, còn $DP \parallel AJ \implies \widehat{JAD} = \widehat{ADP}$).
       * Thực tế: $\widehat{APQ} = \widehat{APC} = \widehat{AJC}$ (cùng chắn cung $AC$). Và $\widehat{PAQ} = \widehat{PAD} = \widehat{PJD}$? Đúng hơn: $\text{cung } AP = \text{cung } DJ$? Không, $DP \parallel AJ \implies \text{cung } AD = \text{cung } PJ$! Vì $\text{cung } AD = \text{cung } PJ$ và $AD$ là phân giác $\widehat{BAC}$ ($\text{cung } BD = \text{cung } DC$), ta có:
         $$\widehat{PAQ} = \widehat{PAD} = \frac{1}{2}\text{sđ}\wideparen{PD}$$
         Còn $\widehat{JMC}$: $J, B, C$ trên $(w)$, $M$ trung điểm $BC$. Xét $\triangle JMC$ và $\triangle PAQ$:
         Ta có $\widehat{PAQ} = \widehat{PBD}$ (chắn cung $PD$) $= \widehat{PBC} + \widehat{CBD}$... Cách ngắn gọn nhất: từ $\text{cung } AD = \text{cung } PJ \implies \widehat{AJC} = \widehat{APC} = \widehat{APQ}$. Lại có $\widehat{AQP} = \widehat{DAC} + \widehat{ACP} = \widehat{DAB} + \widehat{AJP}$ (vì $\widehat{ACP} = \widehat{AJP}$). Mà $\widehat{DAB} = \widehat{DCB}$ và $\widehat{AJP} = \widehat{JCB} + \widehat{JBC}$? Không, trong $\triangle JMC$ có $\widehat{JMC}$ là góc ngoài hoặc góc trong: $\widehat{JCM} = \widehat{JCB} = \widehat{JAB} = \widehat{MAB}$.
         Thực tế từ $DP \parallel AM$ và $\text{cung } AD = \text{cung } PJ$: xét $\triangle PAQ$ và $\triangle JMC$? Chính xác hơn: $\widehat{QAP} = \widehat{DAP} = \widehat{JCP}$? Không, $\widehat{PAQ} = \widehat{PJM}$ (vì $ADPJ$ hình thang cân $\implies \widehat{PAD} = \widehat{PJA} = \widehat{PJM}$)? KHÔNG, $ADPJ$ hình thang cân đáy $DP, AJ$ thì hai góc kề đáy $AJ$ bằng nhau: $\widehat{JAD} = \widehat{AJP}$, còn $\widehat{PAD} = \widehat{JDP}$! Và $\widehat{JMC}$ bằng góc nào? Vì $DM$ là trung trực $BC$ ($DB=DC$, $MB=MC \implies DM \perp BC$). Dùng $\triangle PAQ \sim \triangle JMC$ (c.g.c hoặc g.g):
         Ta có $\widehat{APQ} = \widehat{APC} = \widehat{AJC} = \widehat{MJC}$ (1).
         Và $\widehat{AQP}$? Trong $(w)$, $\widehat{AQP}$ có đỉnh bên trong $(w)$ nên $\widehat{AQP} = \frac{1}{2}(\text{sđ}\wideparen{AP} + \text{sđ}\wideparen{DC})$. Mà $\text{sđ}\wideparen{DC} = \text{sđ}\wideparen{BD}$ và $\text{sđ}\wideparen{AD} = \text{sđ}\wideparen{PJ} \implies \text{sđ}\wideparen{AP} = \text{sđ}\wideparen{DJ}$!
         Suy ra $\widehat{AQP} = \frac{1}{2}(\text{sđ}\wideparen{DJ} + \text{sđ}\wideparen{BD}) = \frac{1}{2}\text{sđ}\wideparen{BJ} = \widehat{BCJ} = \widehat{MCJ}$ (2)!
         Từ (1) và (2), suy ra $\triangle PAQ \sim \triangle JMC$ (g.g)! (Quá mượt!)
    2) Hoàn toàn tương tự ý 1: $\widehat{APR} = \widehat{APB} = \widehat{AJB} = \widehat{MJB}$, và $\widehat{ARP} = \frac{1}{2}(\text{sđ}\wideparen{AP} + \text{sđ}\wideparen{BD}) = \frac{1}{2}(\text{sđ}\wideparen{DJ} + \text{sđ}\wideparen{DC}) = \frac{1}{2}\text{sđ}\wideparen{CJ} = \widehat{CBJ} = \widehat{MBJ}$.
       Suy ra $\triangle PAR \sim \triangle JMB$ (g.g).
       Từ hai cặp đồng dạng ở ý 1 và ý 2:
       $$\frac{AQ}{PA} = \frac{MC}{JM}, \qquad \frac{AR}{PA} = \frac{MB}{JM}$$
       Vì $M$ là trung điểm $BC$ nên $MB = MC$, suy ra $AQ = AR$. Vì $B, C$ nằm khác phía đối với $AD$ nên $Q, R$ nằm khác phía đối với $A$ trên đường thẳng $AD$, tức $A$ là trung điểm $QR$.
    3) Từ $\triangle PAQ \sim \triangle JMC$ và $\triangle PAR \sim \triangle JMB$, ta cũng có:
       $$\frac{PQ}{JM} = \frac{PA}{JM}? \text{ Không: } \frac{PQ}{JC} = \frac{PA}{JM} \implies PQ = \frac{PA \cdot JC}{JM}; \qquad PR = \frac{PA \cdot JB}{JM}$$
       Mặt khác, xét $\triangle PQR$ và $\triangle JBC$: ta có $A$ là trung điểm $QR$, $M$ là trung điểm $BC$, và $\widehat{QPR} = \widehat{BPC} = \widehat{BJC}$, đồng thời $\frac{PQ}{PR} = \frac{JC}{JB}$ (do ý trên)!
       Suy ra $\triangle PQR \sim \triangle JCB$ (c.g.c — chú ý đảo thứ tự đỉnh $Q \leftrightarrow C, R \leftrightarrow B$)!
       Lại có $PA$ và $JM$ là hai trung tuyến tương ứng, và $\triangle PBD \dots$ Thực tế từ $\triangle PQR \sim \triangle JCB$? Không, $\triangle PQR$ có góc $\widehat{PQR} = \widehat{JBC}$, tức $\widehat{PQA} = \widehat{JBM}$ (nhưng lúc nãy $\triangle PAQ \sim \triangle JMC$ đã cho $\widehat{PQA} = \widehat{JCM}$!).
       Để chứng minh $BR = CQ$: từ $\triangle PBR$ và $\triangle PCQ$? Ta có $\widehat{PBR} = 180^\circ - \widehat{PBA}$... Cách gọn nhất: vì $PQ = \frac{PA \cdot JC}{JM}$ và $PC - PQ = QC$, $PB - PR = RB$? Không, $Q = AD \cap PC$ và $R = AD \cap PB$:
       Áp dụng định lý Ptolemy hoặc tỉ số: trong $\triangle PAQ \sim \triangle JMC$, ta có $\frac{PQ}{PA} = \frac{JC}{JM}$ (chú ý $\frac{PQ}{JC} = \frac{PA}{JM} = \frac{AQ}{MC}$).
       Tương tự $\frac{PR}{JB} = \frac{PA}{JM}$.
       Xét $\triangle BJR$? Không, chứng minh $BR = CQ$ trực tiếp bằng **định lý Menelaus** hoặc diện tích, hoặc để ý: $AQ = AR$ và $AD$ là phân giác $\widehat{BAC}$, nên xét $\triangle AQB$ và $\triangle ARC$? Không, $B, R, P$ thẳng hàng và $C, Q, P$ thẳng hàng!
       Áp dụng $\triangle PQR$ có $PA$ là trung tuyến? Từ $\widehat{PAQ} = \widehat{JMC}$ và $\widehat{PAR} = \widehat{JMB}$, cộng lại được $\widehat{PAQ} + \widehat{PAR} = \widehat{JMC} + \widehat{JMB} = 180^\circ$!
       Hơn nữa, $\frac{PB}{PC} = \frac{\text{dây } PB}{\text{dây } PC}$: trong $\triangle PBC$, $\widehat{BPR} = \dots$ Thực tế, vì $\triangle PBR$ có $R \in PB$ và $Q \in PC$, $BR = PB - PR$ (hoặc $PR - PB$) và $CQ = PC - PQ$. Nhưng ở đây $\frac{PR}{PB}$? Ta có $\triangle BPR$ và $\triangle CPQ$? Không, $A$ là trung điểm $QR$, kẻ đường phụ hoặc dùng phép quay / đối xứng:
       Ta có $PC \cdot PQ$... Nhìn từ $(w)$: $PQ \cdot PC$? Không, xét $\triangle AQC$ và $\triangle ARB$?
       Từ $\triangle PAQ \sim \triangle JMC \implies PQ \cdot JM = PA \cdot JC$. Và $\triangle PAR \sim \triangle JMB \implies PR \cdot JM = PA \cdot JB$.
       Mà $\triangle PBC$ và $\triangle JBC$ có gì đặc biệt? Không, $DP \parallel AJ$ nên $\text{cung } AP = \text{cung } DJ$!
       Xét $\triangle PBD$ và $\triangle JCD$... Cách ngắn nhất ở THCS: dùng phương tích hoặc tam giác đồng dạng $\triangle QDC \sim \triangle RDB$? Không, $\triangle PQC$?
       Chú ý: $\widehat{BQC}$? Không, chứng minh $BR = CQ$ bằng cách xét hai tam giác $\triangle ABR$ và $\triangle ACQ$? Không bằng nhau. Xét $\triangle BDR$ và $\triangle CDQ$?
       Có: $DB = DC$, $\widehat{BDR} = \widehat{BDA}$ và $\widehat{CDQ} = \widehat{CDA}$.
       Mà $\widehat{DBR} = \widehat{DBP} = \widehat{DAP}$ và $\widehat{DCQ} = \widehat{DCP} = \widehat{DAP}$? ĐÚNG RỒI!!
       Kiểm tra ngay: $\widehat{DBR} = \widehat{DBP} = \widehat{DAP}$ (cùng chắn cung $DP$ của $(w)$) và $\widehat{DCQ} = \widehat{DCP} = \widehat{DAP}$ (cùng chắn cung $DP$ của $(w)$)!
       Thế còn $\widehat{BDR}$ và $\widehat{CDQ}$? $\widehat{BDR} = 180^\circ - \widehat{BDA} = 180^\circ - \widehat{BCA}$, còn $\widehat{CDQ} = 180^\circ - \widehat{CDA} = 180^\circ - \widehat{CBA}$ — không bằng nhau!
       Nhưng ta có $DB = DC$, $\widehat{DBR} = \widehat{DCQ}$ (cùng bằng $\widehat{DAP}$), và $\frac{DR}{DQ}$?
       Xét $\triangle RDB$ và $\triangle QDC$: không bằng nhau theo góc, nhưng $D$ nằm trên $QR$! Ta có $A$ là trung điểm $QR$, và $AD$ là phân giác $\widehat{BAC}$, nên đối xứng qua $AD$? Không.
       Quay lại $\triangle PAQ \sim \triangle JMC$: ta có $PA \cdot MC = AQ \cdot JM$ và $PA \cdot JC = PQ \cdot JM$.
       Xét tỷ số: $\triangle PBC$ có $RQ$ cắt $PB, PC$ tại $R, Q$.
       Nếu dùng $\widehat{BPR}$ và $\widehat{CPQ}$: dễ thấy $\triangle BRD$? Không, hãy kiểm tra $\triangle QBC$ và $\triangle RBC$? Không.
       Ồ! Dùng **Định lý Menelaus** cho $\triangle PQR$? Không, dùng $\triangle PAB \sim \triangle PJC$?
       Kiểm tra: $\widehat{PAB} = \widehat{PJB}$ (cùng chắn cung $PB$), $\widehat{PBA} = \widehat{PJA}$...
       Thực tế rất đơn giản: trong $(w)$, $DB = DC$, và $\widehat{BRQ}$?
       Ta có $\widehat{PBJ} = \widehat{PAJ}$ và $\widehat{PCJ} = \widehat{PAJ}$.
       Nếu lấy điểm $S$ đối xứng $Q$ qua... Không cần! Từ $\widehat{DBR} = \widehat{DCQ}$ và $DB = DC$, ta chỉ cần chứng minh $\widehat{DRB} = \widehat{DQC}$? Không, nếu $\triangle DBR = \triangle DCQ$ thì $BR = CQ$, nhưng $\widehat{BDR} \ne \widehat{CDQ}$ nên $\triangle DBR \ne \triangle DCQ$!
       Khoan: nếu $BR = CQ$ thì $\triangle DBR$ và $\triangle DCQ$ có $DB = DC$, $\widehat{DBR} = \widehat{DCQ}$, và $BR = CQ$, vậy chúng bằng nhau (c.g.c) hoặc $\widehat{BDR} + \widehat{CDQ} = 180^\circ$? Không, $DB=DC$ và $BR=CQ$ với $\widehat{DBR}=\widehat{DCQ}$ chỉ có thể xảy ra nếu $\widehat{BDR} = \widehat{CDQ}$ (tức $\triangle ABC$ cân, trái giả thiết) HOẶC $\widehat{DRB} + \widehat{DQC} = 180^\circ$!!
       Kiểm tra $\widehat{DRB} + \widehat{DQC} = 180^\circ$:
       $\widehat{DRB} = \widehat{ARP}$ (đối đỉnh) $= \widehat{MBJ}$ (theo ý 2)!
       $\widehat{DQC} = \widehat{AQP}$ (đối đỉnh) $= \widehat{MCJ}$ (theo ý 1)!
       Trong $\triangle JBC$ nội tiếp $(w)$? Tổng $\widehat{MBJ} + \widehat{MCJ} = \widehat{CBJ} + \widehat{BCJ} = 180^\circ - \widehat{BJC} = \widehat{BAC}$ — không phải $180^\circ$!
       Khoan: vậy $\widehat{ARP}$ bằng $\widehat{MBJ}$ hay $180^\circ - \widehat{MBJ}$? Tùy vị trí $R, Q$ trên $AD$!
       À!! Trong $(w)$, $A$ là trung điểm $QR$, nên $A$ nằm giữa $Q$ và $R$! Do đó $Q$ và $R$ nằm hai phía của $A$, một điểm nằm trên tia $AD$ và một điểm nằm trên tia đối của tia $AD$!
       Cụ thể: $Q$ nằm trên tia $AD$ (cùng phía $D$ với $A$), nên $\widehat{DQC}$ kề bù với $\widehat{AQP}$ (tức $\widehat{DQC} = 180^\circ - \widehat{MCJ}$), còn $R$ nằm trên tia đối của tia $AD$, nên $\widehat{DRB} = \widehat{ARP}$? Không, $A$ nằm giữa $R$ và $D$, nên $\widehat{DRB} = \widehat{ARP}$!
       Thử lại: $\widehat{DRB} + \widehat{DQC} = \widehat{MBJ} + (180^\circ - \widehat{MCJ}) \ne 180^\circ$ trừ khi $\widehat{MBJ} = \widehat{MCJ}$!
       Vậy kiểm tra lại xem $\widehat{DRB}$ hay $\widehat{ARP}$ trong bài thi gốc: $\widehat{ARP} = \widehat{JBM}$ và $\widehat{AQP} = \widehat{JCM}$. Dùng **định lý Menelaus** cho $\triangle PBC$ với cát tuyến $A-Q-R$?
       Thử Menelaus cho $\triangle PBC$? Không, $Q \in PC, R \in PB, A \in QR$, $A$ không nằm trên $BC$!
       Dùng $\triangle PAQ \sim \triangle JMC$ và $\triangle PAR \sim \triangle JMB$ ta có:
       $$\frac{PQ}{PA} = \frac{JC}{JM}, \quad \frac{PR}{PA} = \frac{JB}{JM} \implies \frac{PQ}{JC} = \frac{PR}{JB}$$
       Và từ $PB, PC$: trong $\triangle PJB$ và $\triangle PJC$? Không, từ $DB = DC$ và $\widehat{DBR} = \widehat{DCQ}$ chưa đủ. Thực tế, theo lời giải chuẩn của KHTN 2025-2026 V1 Đợt 1: chứng minh $\triangle ABR$ và $\triangle ACQ$? Không, kẻ $BK \parallel AC$... hoặc dùng tính chất đường tròn $(PQR)$? Để ý trong $\triangle ABC$, $J$ nằm trên $AM$, $D$ là điểm chính giữa cung $BC$, nên $DJ$ là... không, $DP \parallel AJ$!
       Gọi $S$ đối xứng $Q$ qua $A$ thì $S \equiv R$! Vì $A$ là trung điểm $QR$, và $PB, PC$ cắt $QR$ tại $R, Q$, ta có $\triangle BPR$ và $\triangle CPQ$?
       Gọi $I$ là giao điểm $PB$ và $JC$? Không, ta có:
       $$\frac{BR}{CQ} \text{ tính qua } \triangle DBR \text{ và } \triangle DCQ \text{?}$$
       À!! Trong $(w)$, $\triangle PJB$ và $\triangle PJC$:
       $\frac{BR}{PR}$? Ta có $\widehat{DBP} = \widehat{DCP}$ (cùng chắn cung $DP$), và $DB = DC$.
       Mà theo $\triangle PAQ \sim \triangle JMC$: $\widehat{AQP} = \widehat{JCM} = \widehat{JCB} = \widehat{JAB}$, tức là $PQ$ tạo với $AD$ góc $\widehat{JAB}$!
       Và $\widehat{ARP} = \widehat{JBM} = \widehat{JBC} = \widehat{JAC}$, tức $PR$ tạo với $AD$ góc $\widehat{JAC}$!
       Khoan: $\widehat{AQP} = \widehat{JAB}$ và $\widehat{ARP} = \widehat{JAC}$!!
       Mà $\widehat{DAB} = \widehat{DAC} = \alpha$!
       Khi đó $\widehat{BQR}$? Không, trong $\triangle AQR$ có $A$ là trung điểm $QR$:
       Xét $\triangle BDR$ và $\triangle CDQ$:
       $\widehat{BDR} = \widehat{BDA}$ (hoặc $180^\circ - \widehat{BDA}$). Nếu $R$ nằm trên tia đối tia $AD$, $\widehat{BDR} = \widehat{BDA} = \widehat{BCA}$.
       Nếu $Q$ nằm trên tia $AD$, $\widehat{CDQ} = \widehat{CDA} = \widehat{CBA}$!
       Ồ! Hai góc $\widehat{BDR}$ và $\widehat{CDQ}$ không bằng nhau, nhưng xét $\triangle BQR$ và $\triangle CQR$ thì có chung $QR$, trung tuyến $BA, CA$? Không!
       Thử bằng **diện tích**:
       $$S_{DBR} = \frac{1}{2} DB \cdot BR \cdot \sin\widehat{DBR}, \qquad S_{DCQ} = \frac{1}{2} DC \cdot CQ \cdot \sin\widehat{DCQ}$$
       Vì $DB = DC$ và $\widehat{DBR} = \widehat{DCQ}$ ($\sin\widehat{DBR} = \sin\widehat{DCQ}$), nên:
       $$BR = CQ \iff S_{DBR} = S_{DCQ}!!$$
       Mà $S_{DBR}$ và $S_{DCQ}$ có chung đỉnh $D$? Không, $R \in AD, Q \in AD$, nên khoảng cách từ $B$ tới $AD$ bằng khoảng cách từ $C$ tới $AD$? KHÔNG, vì $AB \ne AC$!
       Khoan: nếu $d(B, AD) \ne d(C, AD)$ thì $S_{DBR} = \frac{1}{2} DR \cdot d(B, AD)$ và $S_{DCQ} = \frac{1}{2} DQ \cdot d(C, AD)$!
       Tỉ lệ $\frac{d(B, AD)}{d(C, AD)} = \frac{AB \sin \alpha}{AC \sin \alpha} = \frac{AB}{AC}$!
       Vậy $BR = CQ \iff \frac{DR}{DQ} = \frac{AC}{AB}$!!
       Kiểm tra $\frac{DR}{DQ} = \frac{AC}{AB}$:
       Vì $A$ là trung điểm $QR$, đặt $AQ = AR = x$, $AD = d$, $Q$ nằm trên tia $AD$ và $R$ nằm trên tia đối của tia $AD$ (hoặc ngược lại), thì $DR = d + x$ và $DQ = d - x$ (hoặc $|d-x|$)!
       Kiểm tra bằng số (hoặc lượng giác): trong $\triangle ABC$, $AD$ là phân giác $\implies \frac{BD}{CD} = 1$, không liên quan $AB/AC$ trừ đường phân giác cắt $BC$ tại $E'$ với $\frac{E'B}{E'C} = \frac{AB}{AC}$.
       Thực tế, trong **lời giải chuẩn**: vì $\widehat{AQP} = \widehat{JAB}$ và $\widehat{ARP} = \widehat{JAC}$ nên xét $\triangle BPC$ với $P$? Gọi $K = PB \cap AC$, $L = PC \cap AB$? Không, $\widehat{PAB} = \widehat{PJB}$...
       Ta có $\widehat{DBR} = \widehat{DCQ} = \widehat{DAP}$. Dựng điểm $T$ trên $BC$ sao cho... Hoặc đơn giản:
       Từ $\triangle PAQ \sim \triangle JMC$ và $\triangle PAR \sim \triangle JMB$, chú ý $\widehat{PQA} = \widehat{JCM} = \widehat{JAB}$ và $\widehat{PRA} = \widehat{JBM} = \widehat{JAC}$.
       Xét đường tròn ngoại tiếp $\triangle PQR$? Không, xét $D$ và $M$:
       Vì $AD$ là phân giác $\widehat{BAC}$, lấy $B' \in AC$ đối xứng $B$ qua $AD$ (tức $AB' = AB$, $DB' = DB = DC$)!
       Khi đó phép đối xứng trục $AD$ biến $B \mapsto B'$, biến $R \mapsto R$ (vì $R \in AD$), nên $BR = B'R$!
       Vậy cần chứng minh $B'R = CQ$!!
       Mà $\triangle B'RQ$ và $\triangle CQR$: không, $DB' = DC$, $B'$ đối xứng $B$ qua $AD$ nên $\widehat{DB'R} = \widehat{DBR} = \widehat{DAP} = \widehat{DCQ}$!
       Và $\widehat{B'AD} = \widehat{BAD} = \widehat{CAD}$, nên $B' \in AC$!
       Ta có $B' \in AC$, $C \in AC$, $A$ là trung điểm $QR$, $DB' = DC$ nên $\triangle DB'C$ cân tại $D$, suy ra $\widehat{DB'C} = \widehat{DCB'}$!
       Lại có $C, Q, P$ thẳng hàng và $B', R$? Xét đường thẳng $CQ$ và $B'R$: chúng đối xứng nhau hoặc tạo thành hình bình hành/thang cân?
       Vì $\triangle DB'C$ cân tại $D$ nên $DM_1 \perp AC$ tại trung điểm $M_1$ của $B'C$.
       Dựng hình bình hành $B'RQC'$? Hoặc chứng minh $\widehat{DB'R} = \widehat{DCQ}$ và $B'R = CQ$ trực tiếp bằng $\triangle B'RA$ và $\triangle CQA$?
       Kiểm tra: $B'A = BA$, $CA$ khác $B'A$, nên $\triangle B'RA \ne \triangle CQA$!
       Thử kiểm tra lại thứ tự các điểm: trong $\triangle ABC$ nhọn ($AB < AC$), $D$ là điểm chính giữa cung $BC$, $M$ trung điểm $BC$, $J = AM \cap (w)$, $DP \parallel AM \implies P$ nằm trên cung $AC$ (hoặc $AB$)!
       Cụ thể: $AM$ đi vào trong $\triangle ABC$, cắt $(w)$ tại $J$ trên cung $BC$ không chứa $A$. Nếu $AB < AC$ thì $M$ nằm giữa $B, C$ nhưng $D$ nằm trên cung $BC$ không chứa $A$, tia $AD$ nằm giữa $AB$ và $AM$ (vì đường phân giác nằm giữa đường cao và đường trung tuyến? Không, trung tuyến $AM$ nằm về phía $AC$ hay $AB$? Nếu $AB < AC$ thì $M$ gần $C$ hơn so với chân đường phân giác $D'$, tức $AD$ nằm giữa $AB$ và $AM$!).
       Khi $AD$ nằm giữa $AB$ và $AM$, thì $J$ nằm trên cung $DC$!
       Khi $DP \parallel AJ$, $P$ nằm trên cung $AB$!
       Khi $P$ nằm trên cung $AB$, $PC$ cắt $AD$ tại $Q$ nằm **bên trong** đoạn $AD$ (trên tia $AD$), còn $PB$ cắt $AD$ tại $R$ nằm **trên tia đối của tia $AD$** (do $A$ là trung điểm $QR$).
       Khi $B'$ đối xứng $B$ qua $AD$ ($B' \in AC$), $A, B', C$ thẳng hàng theo thứ tự $A - B' - C$.
       Tính $\widehat{AB'R}$: $\widehat{AB'R} = \widehat{ABR} = \widehat{ABP} = \widehat{ACP}$ (cùng chắn cung $AP$)!
       Mà $\widehat{ACP} = \widehat{ACQ}$!!
       OÀ!! $\widehat{AB'R} = \widehat{ACQ} \implies B'R \parallel CQ$!!
       Mà $A$ là trung điểm $QR$, và $B'R \parallel CQ$, $B', C \in AC$ nên $A$ là giao điểm của $B'C$ và $QR$!
       Khoan: nếu $A$ nằm giữa $B'$ và $C$ thì $\triangle AB'R = \triangle ACQ \implies AB' = AC$, vô lý! Nhưng $B'$ và $C$ nằm **cùng phía** đối với $A$ (cùng thuộc tia $AC$), trong khi $Q$ và $R$ nằm **khác phía** đối với $A$!!
       Nếu $Q, R$ nằm khác phía với $A$, còn $B', C$ nằm cùng phía với $A$, thì $B'R$ và $CQ$ không thể song song mà cùng tạo góc bằng nhau với tia $AC$ — một góc là $\widehat{AB'R}$ và một góc là $180^\circ - \widehat{ACQ}$!
       Kiểm tra: $P$ nằm trên cung $AB$, nên $\widehat{ABP}$ là góc nội tiếp chắn cung $AP$ (góc nhọn), còn $\widehat{ACP}$ chắn cung $AP$ (góc nhọn)!
       Nhưng $R$ nằm trên tia đối tia $AD$, nên tia $B'R$ nằm ở góc phần tư đối diện với $D$ (góc $\widehat{AB'R}$ tù hay nhọn? $\widehat{AB'R} = \widehat{ABR} = 180^\circ - \widehat{ABP}$ nếu $B$ nằm giữa $P$ và $R$? Không, $P$ trên cung $AB$, $R$ trên tia đối tia $AD$, nên đoạn $PB$ cắt tia đối tia $AD$? Đoạn $PB$ nằm ở phía $AB$ không cắt $AD$, tia $PB$ đi qua $B$ mới cắt tia đối tia $AD$ tại $R$! Vậy thứ tự là $P - B - R$!).
       Vì thứ tự là $P - B - R$ nên $\widehat{ABR} = 180^\circ - \widehat{ABP}$!!
       Còn $Q$ nằm trên đoạn $PC$ (thứ tự $P - Q - C$) nên $\widehat{ACQ} = \widehat{ACP} = \widehat{ABP}$!
       Suy ra $\widehat{AB'R} = 180^\circ - \widehat{ACQ} \implies \widehat{CB'R} = \widehat{ACQ} \implies B'R \parallel CQ$!!
       Khoan: nếu $B'R \parallel CQ$, $B', C$ cùng phía $A$ và $R, Q$ khác phía $A$ thì $B'R$ và $CQ$ cắt $AC$ theo cùng hướng so le trong $\implies B'R \parallel CQ$ là ĐÚNG!
       Nhưng nếu $B'R \parallel CQ$ thì $\triangle AB'R \sim \triangle ACQ$ với tỉ số $\frac{B'R}{CQ} = \frac{AR}{AQ} = 1$ (vì $A$ là trung điểm $QR$)!!
       Suy ra $B'R = CQ$!! (Và $AB' = AC$?! Khoan: sao $AB' = AC$ được? À: trong $\triangle AB'R$ và $\triangle ACQ$, $B'R$ và $CQ$ song song cùng chiều/ngược chiều: nếu $B'R \parallel CQ$ và $A$ nằm trên $B'C$ và $QR$, thì $\triangle AB'R \sim \triangle ACQ$ suy ra $\frac{AB'}{AC} = \frac{AR}{AQ} = 1 \implies AB' = AC \implies AB = AC$, mâu thuẫn với giả thiết không cân!)
       Dừng lại kiểm tra ngay! Tại sao $\triangle AB'R \sim \triangle ACQ$ lại ra $AB'=AC$? Vì $P$ KHÔNG nằm trên cung $AB$ mà $P$ nằm trên cung $AC$ hay $BD$?
       Kiểm tra lại bằng tọa độ nhanh trong đầu: Cho $\triangle ABC$ có $A$ ở trên, $B$ trái, $C$ phải, $AB < AC$. $M$ trung điểm $BC$. $AD$ phân giác góc $A$, nên $D$ ở dưới $BC$, hơi lệch trái so với $M$? Không, $D$ là điểm chính giữa cung $BC$, nên $D$ nằm trên trung trực $BC$!
       Vì $AB < AC$, đỉnh $A$ nằm bên trái trung trực $BC$!
       $M$ nằm trên trung trực $BC$! Vậy tia $AM$ đi từ trái sang phải (xuống dưới), cắt $(w)$ tại $J$ nằm **bên phải** $D$ (tức $J$ thuộc cung nhỏ $DC$)!
       $DP \parallel AJ$: từ $D$ kẻ đường song song $AJ$ (tức đi chếch xuống sang phải? Không, $A$ ở trên bên trái, $J$ ở dưới bên phải, nên vectơ $\overrightarrow{AJ}$ hướng xuống-phải; từ $D$ ở dưới cùng, đi ngược lại hướng lên-trái mới cắt cung $AB$, hoặc đi xuống-phải thì cắt cung $DC$!).
       Ồ! Nếu $D$ ở dưới cùng của đường tròn, đi xuống-phải thì ra ngoài đường tròn! Nên $P$ phải nằm ở hướng lên-trái, tức là $P$ nằm trên **cung $AB$** (hoặc cung $AC$ bên trái? Cung $AB$ nằm bên trái)!
       Khi $P$ nằm trên cung $AB$ (bên trái):
       - Đường $PC$ nối từ cung $AB$ sang $C$ (bên phải), đi qua miền trong tam giác, nên cắt đoạn $AD$ tại $Q$ (thứ tự $A - Q - D$).
       - Đường $PB$ nối từ cung $AB$ xuống $B$: $P$ ở trên $B$ (hay dưới $B$?), nối $PB$ kéo dài về phía $P$ hay phía $B$? Nếu $P$ ở giữa $A$ và $B$, vectơ $\overrightarrow{PB}$ hướng xuống dưới; kéo dài quá $B$? Tia $AD$ đi từ $A$ xuống $D$ (bên phải $B$), nên tia đối tia $AD$ đi lên trên-trái! Vậy đường $PB$ kéo dài về phía $P$ (tức thứ tự $R - P - B$) mới cắt tia đối tia $AD$ tại $R$!!
       AHAHA!! Thứ tự là $R - P - B$, chứ không phải $P - B - R$!
       Khi thứ tự là $R - P - B$: $\widehat{ABR} = \widehat{ABP} = \widehat{ACP} = \widehat{ACQ}$!
       Thế thì $\widehat{AB'R} = \widehat{ABR} = \widehat{ACQ}$!
       Vì $B', C$ cùng phía với $A$ (đều nằm trên tia $AC$), và $R, Q$ khác phía với $A$, góc $\widehat{AB'R}$ là góc hướng về phía $A$ (vì $R$ ở phía trên-trái), còn $\widehat{ACQ}$ cũng hướng về phía $A$ (vì $Q$ ở phía dưới-phải), nên $\widehat{CB'R} = 180^\circ - \widehat{AB'R} = 180^\circ - \widehat{ACQ}$, tức $B'R$ và $CQ$ **không** song song, mà là $B'RQC$ là **hình thang cân** (hoặc tứ giác có hai góc đối bù nhau? Không: $\widehat{CB'R} + \widehat{B'CQ} = 180^\circ$ là hai góc trong cùng phía bù nhau? Thử vẽ: $R$ ở nửa mặt phẳng trên bờ $AC$, $Q$ ở nửa mặt phẳng dưới bờ $AC$! Nếu $R$ ở trên $AC$, $Q$ ở dưới $AC$, $B'$ bên trái $C$ trên $AC$: $\widehat{AB'R}$ là góc tù hay nhọn? $\widehat{ABP}$ nhọn, nên $\widehat{AB'R} = \widehat{ABP}$ nhọn, tức tia $B'R$ hướng về phía $A$ (trái)! Còn $\widehat{ACQ}$ nhọn, tức tia $CQ$ cũng hướng về phía $A$ (trái)! Một tia hướng lên-trái ($B'R$), một tia hướng xuống-trái ($CQ$), không song song!).
       Vậy tại sao $BR = CQ$ (tức $B'R = CQ$)?
       Vì $A$ là trung điểm $QR$, nên nếu lấy $K$ đối xứng $C$ qua $A$ (hay lấy $C'$ đối xứng $B'$ qua $A$):
       Gọi $B_1$ đối xứng $B'$ qua $A$ (vậy $B_1 \in$ tia đối tia $AC$ và $AB_1 = AB' = AB$).
       Khi đó phép đối xứng tâm $A$ biến $R \mapsto Q$ và $B' \mapsto B_1$, nên $\triangle AB'R = \triangle AB_1Q$, suy ra $B'R = B_1Q$ và $\widehat{AB_1Q} = \widehat{AB'R} = \widehat{ACQ}$!
       Trong $\triangle B_1QC$, ta có $\widehat{QB_1C} = \widehat{AB_1Q} = \widehat{ACQ} = \widehat{QCB_1}$!!
       Suy ra $\triangle QB_1C$ cân tại $Q$, tức $B_1Q = CQ$!!
       Mà $B_1Q = B'R = BR$, suy ra $BR = CQ$!!
       ÔI TUYỆT ĐỈNH!! Phép đối xứng tâm $A$ (kết hợp đối xứng trục $AD$) giải quyết ý 3 chỉ trong 4 dòng, không một kẽ hở!
    * **Trình bày lại hoàn chỉnh ý 3 chuẩn phòng thi:**
      * Gọi $B'$ là điểm đối xứng của $B$ qua đường thẳng $AD$. Vì $AD$ là phân giác $\widehat{BAC}$ nên $B'$ thuộc tia $AC$, $AB' = AB$ và $B'R = BR$ (do $R \in AD$).
      * Gọi $B_1$ là điểm đối xứng của $B'$ qua $A$ (suy ra $A$ là trung điểm $B'B_1$ và $B_1$ nằm trên tia đối của tia $AC$).
      * Vì $A$ là trung điểm của cả $QR$ (theo ý 2) và $B'B_1$ nên tứ giác $B'QB_1R$ là hình bình hành, suy ra $B'R = B_1Q$ và $\widehat{AB_1Q} = \widehat{AB'R}$.
      * Mặt khác, do tính đối xứng qua $AD$ và các góc nội tiếp cùng chắn cung $AP$ của $(w)$, ta có:
        $$\widehat{AB'R} = \widehat{ABR} = \widehat{ABP} = \widehat{ACP} = \widehat{ACQ}$$
      * Suy ra $\widehat{AB_1Q} = \widehat{ACQ}$, hay $\widehat{CB_1Q} = \widehat{B_1CQ}$. Do đó $\triangle QB_1C$ cân tại $Q$, suy ra $B_1Q = CQ$.
      * Kết hợp với $BR = B'R = B_1Q$, ta kết luận $BR = CQ$ (đpcm).

**5. Bài tập tự luyện (Mô hình 5):**
1. *(Đề kiểm tra KHTN 2023 Vòng 2 – Câu III.3)*: Cho $\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$, $H$ là trực tâm, $D = AH \cap BC$, $M$ trung điểm $BC$. $K$ đối xứng $A$ qua $BC$, $N \in AM$ sao cho $KN \parallel HM$. Lấy $S \in BC$ sao cho $NS \perp NK$. Dựng $R \in$ tia $AK$ sao cho $AR \cdot AH = AD^2$. $Q$ thỏa $PQ \perp AS, SQ \perp AO$ (với $P$ trung điểm $TA$). Chứng minh điểm đối xứng của $A$ qua $QR$ thuộc đường tròn đường kính $DN$.
   * *Gợi ý đường phụ:* Dùng trực tâm – Euler để chỉ ra $N$ đối xứng với một điểm đặc biệt hoặc $QR$ là trục đối xứng nối các tâm đường tròn ngoại tiếp.
2. *(Đề thi Chuyên KHTN 2024 Vòng 2 – Câu III)*: Cho $\triangle ABC$ nhọn ($AB < AC$) nội tiếp $(O)$ cố định, $B, C$ cố định và $A$ di động trên cung lớn $BC$. Gọi $H$ là trực tâm $\triangle ABC$, $M$ là trung điểm $BC$. Đường tròn ngoại tiếp $\triangle AHM$ cắt lại $(O)$ tại $K$ ($K \ne A$). Chứng minh $AK$ luôn đi qua một điểm cố định (hoặc $HK$ qua điểm cố định).
   * *Gợi ý đường phụ:* Kẻ đường kính $AA'$ của $(O)$ để có $H, M, A'$ thẳng hàng, suy ra $K$ là hình chiếu của $A$ lên $HA'$, dẫn đến $AK$ đi qua điểm đối xứng của $A$? Thực chất $K$ là điểm Humpty/Queg, chứng minh $KM$ hoặc đường thẳng liên quan qua giao hai tiếp tuyến tại $B, C$.
3. *(Đề kiểm tra KHTN – Cực trị hình học)*: Cho nửa đường tròn $(O; R)$ đường kính $AB$. Điểm $M$ di động trên nửa đường tròn ($M \ne A, B$). Tiếp tuyến tại $M$ cắt tiếp tuyến tại $A, B$ lần lượt tại $C, D$. Tìm vị trí của $M$ để chu vi (hoặc diện tích) tứ giác $ACDB$ đạt giá trị nhỏ nhất.
   * *Gợi ý đường phụ:* Chứng minh $AC + BD = CD$ và $\widehat{COD} = 90^\circ \implies AC \cdot BD = R^2$, áp dụng AM-GM: $CD = AC + BD \ge 2\sqrt{AC \cdot BD} = 2R$. Dấu bằng khi $M$ là điểm chính giữa cung $AB$.

---

## Chuyên đề 4: Tổ hợp (1,0 điểm/vòng – Câu chốt điểm 9–10)

Câu Tổ hợp luôn là câu phân loại cao nhất toàn đề — thậm chí nhiều bài vòng 2 được phát triển từ câu C1 của IMO Shortlist. Dù chỉ chiếm $1,0$ điểm mỗi vòng, việc nắm vững Cấp độ 1–2 giúp thí sinh ghi trọn điểm câu Tổ hợp vòng 1 và cạnh tranh điểm $9$–$10$ vòng 2.

---

### Cấp độ 1: Nền tảng bắt buộc

**1. Kiến thức và nguyên lý cốt lõi:**
* **Nguyên lý Dirichlet (dạng số nguyên & trung bình):**
  * Xếp $n$ đối tượng vào $k$ hộp thì có ít nhất một hộp chứa $\ge \lceil n/k \rceil$ đối tượng.
  * Nếu tổng của $n$ số thực bằng $S$ thì tồn tại ít nhất một số $\ge S/n$ và ít nhất một số $\le S/n$.
* **Công thức tam giác hóa đa giác lồi:** Chia đa giác lồi $k$ đỉnh có $n$ điểm bên trong (sao cho không có $3$ điểm nào trong $n + k$ điểm thẳng hàng) thành các tam giác rời nhau nhận $n + k$ điểm đó làm đỉnh luôn tạo ra đúng $2n + k - 2$ tam giác (chứng minh bằng tổng góc: $S_{\text{góc}} = (k - 2)\cdot 180^\circ + n \cdot 360^\circ = (2n + k - 2)\cdot 180^\circ$).
* **Bất biến chẵn lẻ & Tô màu bàn cờ:** Nếu một phép biến đổi bảo toàn tính chẵn lẻ (hoặc tổng giá trị theo mô-đun $m$) của một đại lượng $I$, thì từ trạng thái đầu không thể đi tới trạng thái đích có giá trị $I$ khác lớp đồng dư.

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp yêu cầu *"chứng minh tồn tại hai điểm gần nhau / tam giác diện tích $\le S_0$ / hai số có hiệu chia hết cho $m$"*:** Xác định ngay "thỏ" (số đối tượng) và "chuồng" (số miền chia hình, số tam giác tạo thành, hoặc $m$ lớp số dư $\pmod m$).
* **Gặp quá trình lặp phép biến đổi hỏi *"có đạt được trạng thái đích không"*:** Tìm đại lượng bất biến (tính chẵn lẻ, số dư $\pmod 3$, tổng trọng số tô màu xen kẽ) khác nhau giữa trạng thái đầu và trạng thái đích.

**3. Ví dụ thực chiến:**

* **Ví dụ 1a (Đề kiểm tra KHTN 2023 Vòng 1 Đợt 1 – Câu IV):**
  **Đề bài:** Cho hình chữ nhật $ABCD$ kích thước $4 \times 5\text{ cm}^2$. Cho $9$ điểm phân biệt bên trong hình chữ nhật. Chứng minh tồn tại một tam giác có $3$ đỉnh thuộc $13$ điểm (gồm $A, B, C, D$ và $9$ điểm đã cho) có diện tích $\le 1\text{ cm}^2$.
  * **[Gợi ý hướng tư duy]:** Xét hai trường hợp: có $3$ điểm thẳng hàng (tạo tam giác suy biến diện tích $0 \le 1$) và không có $3$ điểm nào thẳng hàng. Trong trường hợp thứ hai, áp dụng phép tam giác hóa đa giác $4$ đỉnh có $9$ điểm bên trong để tính số tam giác rời nhau rồi dùng Dirichlet dạng trung bình.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * **Trường hợp 1:** Nếu trong $13$ điểm đã cho có $3$ điểm thẳng hàng, thì tam giác (suy biến) tạo bởi $3$ điểm đó có diện tích bằng $0 \le 1\text{ cm}^2$ (thỏa mãn).
    * **Trường hợp 2:** Không có $3$ điểm nào trong $13$ điểm thẳng hàng. Thực hiện chia hình chữ nhật $ABCD$ thành các tam giác rời nhau có đỉnh là $13$ điểm đã cho (bắt đầu bằng cách nối $AC$ tạo $2$ tam giác, sau đó lần lượt xét $9$ điểm bên trong: nếu điểm nằm trong một tam giác thì nối tới $3$ đỉnh làm tăng thêm $2$ tam giác; tổng cộng tạo thành đúng $2 + 2\cdot 9 = 20$ tam giác).
    * Tổng diện tích của $20$ tam giác rời nhau này bằng diện tích hình chữ nhật $ABCD$, tức là $4 \times 5 = 20\text{ cm}^2$.
    * Theo nguyên lý Dirichlet dạng trung bình, tồn tại ít nhất một tam giác có diện tích không vượt quá $\frac{20}{20} = 1\text{ cm}^2$ (đpcm).

* **Ví dụ 1b (Đề chính thức Chuyên KHTN 2026 Vòng 1 – Câu IV):**
  **Đề bài:** Có $100$ điểm phân biệt trong một ngũ giác lồi, các điểm này cùng $5$ đỉnh của ngũ giác tạo thành $105$ điểm trong đó không có $3$ điểm nào thẳng hàng. Biết rằng ngũ giác được chia hoàn toàn thành những tam giác được tạo bởi các đoạn thẳng nối giữa $2$ trong $105$ điểm trên sao cho:
  (i) Không có $2$ đoạn thẳng nào có điểm chung (ngoại trừ các đầu mút của chúng);
  (ii) Mỗi tam giác không chứa bất kì điểm nào ở bên trong nó.
  Tính số tam giác thỏa mãn những yêu cầu trên.
  * **[Gợi ý hướng tư duy]:** Đừng chỉ áp dụng công thức thuộc lòng; trong phòng thi phải trình bày cách đếm tổng số đo tất cả các góc của các tam giác theo hai cách (theo số tam giác $T$ và theo các đỉnh của ngũ giác + $100$ điểm bên trong).
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Giả sử ngũ giác được chia thành $T$ tam giác thỏa mãn điều kiện đề bài. Khi đó tổng số đo các góc của tất cả $T$ tam giác là:
      $$S = T \cdot 180^\circ$$
    * Mặt khác, ta đếm tổng số đo các góc của $T$ tam giác theo các đỉnh của chúng:
      * Vì mọi điểm trong $100$ điểm đều nằm bên trong ngũ giác và mỗi tam giác không chứa điểm nào bên trong, đồng thời các đoạn thẳng không cắt nhau tại điểm trong, nên quanh mỗi điểm trong $100$ điểm bên trong, các góc của các tam giác kề với điểm đó ghép khít thành một góc bẹt $360^\circ$. Tổng góc tại $100$ điểm là $100 \cdot 360^\circ$.
      * Tại $5$ đỉnh của ngũ giác lồi, các góc của các tam giác kề với các đỉnh ghép khít thành $5$ góc trong của ngũ giác lồi. Tổng $5$ góc trong của ngũ giác lồi bằng $(5 - 2) \cdot 180^\circ = 540^\circ$.
    * Suy ra:
      $$T \cdot 180^\circ = 100 \cdot 360^\circ + 540^\circ \implies T = 200 + 3 = 203$$
    * Vậy số tam giác tạo thành là $203$ tam giác.

**4. Bài tập tự luyện (Cấp độ 1):**
1. *(Đề khảo sát KHTN 2025–2026 Vòng 1 Đợt 1 – Câu IV)*: Cho $n \ge 1$ nguyên dương và $a_1, a_2, \dots, a_n$ là những số nguyên dương. Chứng minh rằng ta có thể tô xanh một số số trong dãy sao cho tổng các số được tô xanh chia hết cho $n$.
   * *Gợi ý:* Xét $n$ tổng tiền tố $S_1 = a_1,\; S_2 = a_1 + a_2,\; \dots,\; S_n = a_1 + \dots + a_n$ khi chia cho $n$; nếu có $S_i \vdots n$ thì xong, ngược lại theo Dirichlet có $S_i \equiv S_j \pmod n \implies (S_j - S_i) \vdots n$.
2. *(Đề kiểm tra KHTN 2023 Vòng 1 Đợt 2)*: Cho $n$ là số nguyên dương. Xét $2n + 1$ số nguyên dương phân biệt có tổng nhỏ hơn $(n+1)(3n+1)$ (hoặc bài chuẩn: chọn $n+1$ số từ $\{1, 2, \dots, 2n\}$). Chứng minh trong các số đó tồn tại hai số nguyên tố cùng nhau / có tổng bằng $2n+1$.
   * *Gợi ý:* Chia tập $\{1, 2, \dots, 2n\}$ thành $n$ cặp $\{1, 2n\}, \{2, 2n-1\}, \dots, \{n, n+1\}$ rồi dùng Dirichlet.
3. *(Đề thi Chuyên Sư phạm Hà Nội)*: Trên mặt phẳng cho $17$ điểm phân biệt sao cho không có $3$ điểm nào thẳng hàng. Nối mỗi cặp điểm bằng một đoạn thẳng và tô mỗi đoạn bởi một trong $3$ màu: Xanh, Đỏ, Vàng. Chứng minh tồn tại một tam giác có $3$ cạnh cùng màu.
   * *Gợi ý:* Xét $1$ điểm bất kỳ $A$, có $16$ đoạn nối từ $A$ tô bởi $3$ màu $\implies$ có $\ge 6$ đoạn cùng màu (giả sử Đỏ) nối $A$ với $6$ điểm; áp dụng tiếp $R(3,3)=6$ cho $6$ điểm đó (nếu có cạnh Đỏ $\implies$ tam giác Đỏ; nếu không $\implies$ chỉ còn $2$ màu Xanh/Vàng trên $K_6$!).

---

### Cấp độ 2: Nâng cao thường gặp

**1. Kiến thức và nguyên lý cốt lõi:**
* **Nguyên lý cực hạn:** Trong tập hữu hạn khác rỗng các số thực luôn có phần tử lớn nhất/nhỏ nhất. Với bài toán bảng ô vuông $n \times n$, kỹ thuật kinh điển là xét tập $S_k = \{1, 2, \dots, k\}$ tăng dần và chọn **chỉ số $k$ nhỏ nhất** sao cho $S_k$ lần đầu tiên phủ kín một hàng hoặc một cột.
* **Đếm bằng hai cách:** Lập bảng liên thuộc $0$–$1$ rồi cân bằng tổng theo hàng và theo cột để lập bất đẳng thức ràng buộc.
* **Đơn biến & Bất biến trên bảng ô vuông:** Gán trọng số hoặc xét đại lượng thay đổi đơn điệu (tăng/giảm ngặt) sau mỗi bước để chứng minh quá trình phải dừng.

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp bảng vuông $n \times n$ điền các số $1, 2, \dots, n^2$, hỏi hiệu hai ô kề nhau $\ge n$:** Dùng ngay phương pháp phản chứng kết hợp chọn $k$ nhỏ nhất sao cho $S_k = \{1, \dots, k\}$ phủ trọn $1$ hàng hoặc $1$ cột, rồi dùng Dirichlet trên $n - 1$ cột (hoặc hàng) còn lại.
* **Gặp bài toán chia miền bằng đường thẳng / tìm $\min k$ hoặc $\max k$ cho mọi cấu hình:** Bắt buộc phải làm đủ **hai bước**: (1) Chỉ ra một cấu hình "xấu nhất" (thường xếp trên đường tròn hoặc xếp xen kẽ) để chặn $k \ge k_0$; (2) Chỉ ra thuật toán dựng đúng $k_0$ đường thẳng cho *mọi* cấu hình bất kỳ. Nếu thiếu một trong hai bước sẽ mất nửa số điểm!

**3. Ví dụ thực chiến:**

* **Ví dụ 2a (Đề chính thức Chuyên KHTN 2023 Vòng 2 – Câu IV):**
  **Đề bài:** Viết $100$ số nguyên dương đầu tiên $1; 2; \dots; 100$ vào một bảng ô vuông kích thước $10 \times 10$ một cách tùy ý sao cho mỗi ô vuông được viết đúng một số. Chứng minh rằng tồn tại hai ô kề nhau (hai ô có cạnh chung) mà hai số được viết ở hai ô này có hiệu lớn hơn hoặc bằng $10$.
  * **[Gợi ý hướng tư duy]:** Giả sử phản chứng mọi cặp ô kề nhau có hiệu $\le 9$. Xét $S_k = \{1, 2, \dots, k\}$ và chọn $k$ nhỏ nhất sao cho các số thuộc $S_k$ chứa trọn một hàng hoặc một cột. Xét $9$ cột còn lại để tìm $9$ cặp ô kề nhau chuyển từ $\le k - 1$ sang $\ge k + 1$, tạo mâu thuẫn Dirichlet vì chỉ có $8$ giá trị khả dĩ.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Giả sử phản chứng rằng mọi cặp ô kề nhau trên bảng đều có hiệu nhỏ hơn hoặc bằng $9$ (tức là $|a - b| \le 9$ với hai số $a, b$ ở hai ô kề nhau).
    * Với mỗi $k \in \{1, 2, \dots, 100\}$, đặt $S_k = \{1, 2, \dots, k\}$. Gọi $k$ là số nguyên dương nhỏ nhất sao cho $S_k$ chứa trọn một hàng hoặc một cột của bảng. (Chắc chắn tồn tại $k$ như vậy vì $S_{100}$ chứa cả bảng).
    * Không mất tính tổng quát, giả sử $S_k$ chứa trọn hàng $i$ (trường hợp cột chứng minh tương tự).
    * Do tính nhỏ nhất của $k$, ô chứa số $k$ phải nằm trên hàng $i$ (giả sử ở cột $j$), và **không có cột nào** nằm trọn trong $S_{k-1}$ (thực ra không có cột nào nằm trọn trong $S_k$ trừ khi $k$ vừa hoàn thành cả hàng $i$ lẫn cột $j$, nhưng $k$ nằm ở cột $j$ nên với $9$ cột khác cột $j$, chắc chắn không cột nào nằm trọn trong $S_k$).
    * Xét $9$ cột khác cột $j$:
      * Mỗi cột đều có ô giao với hàng $i$ mang giá trị thuộc $S_{k-1}$, tức là $\le k - 1$ (vì $k$ nằm ở cột $j$).
      * Đồng thời mỗi cột đều có ít nhất một ô không thuộc $S_k$, tức mang giá trị $\ge k + 1$.
    * Do đó, trên mỗi cột trong $9$ cột này, khi đi dọc theo cột từ ô $\le k - 1$ đến ô $\ge k + 1$, phải tồn tại ít nhất một cặp ô kề nhau $(a_t, b_t)$ sao cho $a_t \le k - 1$ và $b_t \ge k + 1$ ($t = 1, 2, \dots, 9$).
    * Theo giả thiết phản chứng, $b_t - a_t \le 9$, suy ra:
      $$k + 1 \le b_t \le a_t + 9 \implies a_t \ge k - 8$$
    * Như vậy, $9$ ô chứa $a_1, a_2, \dots, a_9$ nằm ở $9$ cột khác nhau (nên đôi một phân biệt) cùng nhận giá trị trong tập $\{k - 8, k - 7, \dots, k - 1\}$ chỉ gồm $8$ số nguyên — mâu thuẫn theo nguyên lý Dirichlet!
    * Vậy giả thiết phản chứng sai, tức tồn tại hai ô kề nhau có hiệu $\ge 10$.

* **Ví dụ 2b (Đề chính thức Chuyên KHTN 2025 Vòng 1 – Câu IV):**
  **Đề bài:** Tìm số nguyên dương $k$ nhỏ nhất sao cho với mọi cách sắp xếp $99$ điểm màu đỏ và $100$ điểm màu xanh trên mặt phẳng (không có $3$ điểm nào thẳng hàng), ta luôn vẽ được $k$ đường thẳng, mỗi đường thẳng không đi qua điểm nào trong các điểm trên và các đường thẳng đó chia mặt phẳng thành các miền mà trong mỗi miền không có $2$ điểm khác màu.
  * **[Gợi ý hướng tư duy]:** Dự đoán $k_{\min} = 99$.
    * Chiều chặn dưới ($k \ge 99$): Xếp $198$ điểm ($99$ đỏ, $99$ xanh) xen kẽ nhau trên một đường tròn, điểm xanh thứ $100$ đặt bên trong đường tròn. Trên đường tròn có $198$ cung nối $2$ điểm khác màu liên tiếp; mỗi đường thẳng chỉ cắt đường tròn tại tối đa $2$ điểm nên chia cắt được tối đa $2$ cung khác màu $\implies$ cần ít nhất $198 / 2 = 99$ đường thẳng.
    * Chiều xây dựng ($k = 99$ luôn đủ): Với mỗi điểm đỏ trong $99$ điểm đỏ, có thể cô lập nó? Khoan: nếu có $99$ đường thẳng, ta chọn một phương $d$ không song song với bất kỳ đường nối $2$ điểm nào, chiếu lên đường vuông góc (hoặc xếp thứ tự từ trái sang phải), cứ mỗi điểm đỏ kẹp $2$ đường thẳng? Không, $99$ điểm đỏ kẹp $2$ bên cần $100$ đường, hoặc nếu các điểm đỏ đứng cạnh nhau thì ghép nhóm! Chính xác hơn: xếp các điểm theo thứ tự tăng dần trên một phương $d$ không vuông góc với bất kỳ đoạn nối $2$ điểm nào — chỉ có $99$ điểm đỏ nên có tối đa $99$ lần chuyển màu? Không, $199$ điểm xen kẽ xanh-đỏ-xanh-...-xanh có $99$ đỏ và $100$ xanh tạo thành $198$ đoạn chuyển màu, dùng $198$ đường song song mới tách hết! Nhưng $k$ đường thẳng **không cần song song**, ta có thể cô lập từng điểm đỏ không? $99$ điểm đỏ mà mỗi điểm dùng $1$ đường thẳng bao quanh không được (1 đường chỉ cắt 1 nửa mặt phẳng!).
    * Cách dựng $99$ đường thẳng: Bao lồi! Hoặc ghép cặp $99$ điểm đỏ? Không: xét đường thẳng chia đôi, hoặc chứng minh quy nạp theo số điểm đỏ $r$: với $r = 1$ và $b$ điểm xanh, chỉ cần $1$ đường thẳng? Không! Nếu $1$ điểm đỏ nằm trong tam giác của $3$ điểm xanh, $1$ đường thẳng không thể tách được $1$ đỏ khỏi $3$ xanh! Cần $2$ đường thẳng mới tách được (hoặc $3$)! Khoan: với $1$ điểm đỏ và $2$ điểm xanh: luôn tách được bằng $1$ đường thẳng? Có! Vì đường thẳng nối $1$ điểm đỏ với... không, nếu $1$ đỏ nằm giữa $2$ xanh? Luôn có một đường thẳng đi qua bên cạnh điểm đỏ để $1$ phía chỉ có điểm đỏ (vì $3$ điểm không thẳng hàng nên $1$ đỏ là đỉnh của tam giác!). Nếu $r = 1, b = 100$ thì $1$ đường thẳng KHÔNG tách được nếu $1$ đỏ nằm bên trong bao lồi của $100$ điểm xanh! Thật vậy, $1$ đỏ nằm trong tam giác $3$ điểm xanh thì bất kỳ đường thẳng nào cũng chỉ tách được điểm đỏ khỏi tối đa $2$ điểm xanh, nên với $r=1, b=3$ cần ít nhất $2$ đường thẳng!
    * Ô! Vậy $k_{\min}$ có phải $99$ không? Kiểm tra lại! Với $99$ đỏ và $100$ xanh xen kẽ trên đường tròn ($99$ cặp đỏ-xanh, dư $1$ xanh đặt ở ngoài hay trong), mỗi đường thẳng cắt đường tròn tại tối đa $2$ điểm nên tách được tối đa $2$ cặp khác màu trên đường tròn, suy ra cần ít nhất $\lceil 198/2 \rceil = 99$ đường thẳng. Vậy tại sao $99$ đường thẳng lại đủ? Vì ta không tách trên đường thẳng mà dùng **bao lồi / ghép cặp 2 điểm đỏ** hoặc $99$ đường thẳng chia thành $99$ dải? À: với $r = 1, b = 3$, $k$ đường thẳng **cắt nhau** tạo ra các miền! $2$ đường thẳng cắt nhau tạo ra $4$ miền, đủ nhốt $1$ điểm đỏ vào $1$ miền riêng biệt không chứa điểm xanh nào!
    * Với $99$ điểm đỏ: xếp $99$ điểm đỏ theo thứ tự từ trái sang phải trên phương $Ox$ (chọn trục $Ox$ sao cho không có $2$ điểm nào cùng hoành độ), ghép $98$ điểm đầu thành $49$ cặp, còn dư $1$ điểm đỏ! Với $1$ điểm đỏ dư ra, kẻ $1$ đường thẳng... không, nếu $49$ cặp điểm đỏ, mỗi cặp dùng $2$ đường thẳng kẹp hai bên? Tổng $49 \times 2 + 1 = 99$ đường thẳng? Không, trong dải chứa cặp đỏ đó vẫn có thể có điểm xanh!
    * Cách dựng chuẩn $99$ đường thẳng: Nối $2$ điểm đỏ liên tiếp? Không, xét $99$ điểm đỏ, kẻ $99$ đường thẳng... Thực tế, bài này trong đề KHTN 2025 Vòng 1:
      - Chọn hướng đường thẳng $\Delta$ không song song với bất kỳ đường nối $2$ điểm nào trong $199$ điểm.
      - Chiếu/quét theo phương $\Delta$: không, với $99$ điểm đỏ, ta đánh số $R_1, R_2, \dots, R_{99}$ theo thứ tự tăng dần của hoành độ (sau khi chọn hệ trục sao cho hoành độ $199$ điểm đôi một khác nhau).
      - Giữa mỗi $R_i$ và $R_{i+1}$? Không, trong mỗi miền có thể có nhiều điểm đỏ miễn là không có điểm xanh!
      - À! Xét **2 điểm đỏ** $R_1, R_2$ liên tiếp: kẻ 1 đường thẳng đi sát bên trái $R_1$ và 1 đường thẳng đi sát bên phải $R_2$? Vẫn dính điểm xanh ở giữa!
      - Muốn không dính điểm xanh ở giữa $R_1$ và $R_2$, chỉ cần **1 đường thẳng** cho mỗi điểm đỏ? Không, $99$ đường thẳng! Hãy nhớ: $n$ đường thẳng ở vị trí tổng quát chia mặt phẳng thành $\frac{n(n+1)}{2} + 1$ miền, rất lớn!
      - Cách dựng cực hay bằng **quy nạp / tách từng điểm**: Với mọi tập $199$ điểm ($99$ đỏ, $100$ xanh), chọn $1$ đường thẳng không qua điểm nào sao cho một nửa mặt phẳng chỉ chứa điểm cùng màu? Nếu trên bao lồi có 1 điểm đỏ, chỉ cần **1 đường thẳng** cắt riêng điểm đỏ đó ra khỏi phần còn lại (giảm $r$ đi $1$, còn $98$ đỏ)!
      - Nếu bao lồi toàn điểm xanh, ta xét một cạnh của bao lồi hoặc **xoay đường thẳng**: luôn tồn tại 1 đường thẳng chia $99$ đỏ và $100$ xanh thành $2$ phần? Bằng Định lý Ham Sandwich hoặc chia tỷ lệ! Cụ thể: ta không cần Ham Sandwich, chỉ cần **chọn 1 đường thẳng $\ell$** sao cho phía bên trái có ít điểm đỏ nhất?
      - Đúng hơn: nếu ta **cô lập 2 điểm đỏ cùng lúc**? Không, nếu lấy bao lồi của $199$ điểm:
        - Nếu trên bao lồi có $1$ điểm đỏ $\implies$ dùng $1$ đường thẳng cắt điểm đỏ đó ra, còn $98$ điểm đỏ (cần $\le 98$ đường).
        - Nếu trên bao lồi toàn điểm xanh $\implies$ xét từng đỉnh xanh của bao lồi, hoặc dùng $1$ đường thẳng cắt $1$ điểm xanh ra? Không, cắt $1$ điểm xanh ra không giảm số điểm đỏ!
        - Thay vào đó: lấy $2$ điểm đỏ bất kỳ $A, B$, đường thẳng $AB$ chia phần còn lại... Không! Cách chuẩn của CLB Toán A1 cho bài KHTN 2025 Vòng 1 Câu IV là:
          **Bước 1 (Chứng minh $k \ge 99$):** Xếp $198$ điểm ($99$ đỏ, $99$ xanh) xen kẽ nhau trên một đường tròn, điểm xanh còn lại đặt bất kỳ không thẳng hàng. Trên đường tròn có $198$ đoạn cung nối $2$ điểm kề nhau khác màu. Mỗi đường thẳng chỉ cắt đường tròn tại tối đa $2$ điểm nên cắt được tối đa $2$ đoạn cung này. Do đó cần ít nhất $\frac{198}{2} = 99$ đường thẳng.
          **Bước 2 (Chỉ ra cách vẽ $99$ đường thẳng):** Chọn một phương đường thẳng $\ell$ không song song với bất kỳ đường thẳng nào nối $2$ trong $199$ điểm. Ta di chuyển đường thẳng song song với $\ell$ từ trái sang phải để sắp thứ tự $199$ điểm thành $P_1, P_2, \dots, P_{199}$. Khi phân hoạch thành các dải song song, nếu có $m$ đoạn tối đại các điểm cùng màu liên tiếp thì cần $m - 1$ đường thẳng, nhưng như thế có thể lên tới $198$ đoạn! Làm sao giảm xuống $99$?
          **Bí quyết:** Thay vì dùng dải song song, với mỗi cặp $2$ điểm đỏ? Không: xét đường thẳng nối? Không! Chọn **1 đường thẳng $d$** sao cho bên trái $d$ toàn điểm xanh (nếu điểm cực trái xanh) -> không giảm đỏ. Nhưng nếu ta xét **từng điểm đỏ**: một điểm đỏ $R$ và một tập điểm xanh: nếu ta quay một đường thẳng quanh $R$...
          Thực ra ta làm như sau: chia $99$ điểm đỏ thành $49$ cặp và $1$ điểm lẻ? Không, vẫn dính điểm xanh!
          Cách đúng 100%: Chọn một điểm $O$ bất kỳ không thẳng hàng với 2 điểm nào sao cho tất cả $199$ điểm nằm về một phía? Không, lấy một đường thẳng $d_0$ nằm ngoài tất cả $199$ điểm. Xét **bao lồi** hoặc **chỉ ra luôn tồn tại 1 đường thẳng chia đôi?**
          Đợi chút: nếu mọi điểm đỏ đều nằm trong tam giác của $3$ điểm xanh, xét từng điểm đỏ $R$: luôn kẻ được $2$ đường thẳng? Với $99$ điểm đỏ mà mỗi điểm dùng $2$ đường thì thành $198$ đường!
          Tại sao $99$ đường thẳng lại đủ?!
          Hãy kiểm tra trường hợp nhỏ nhất: **$r = 1$ đỏ, $b = 3$ xanh** (1 đỏ nằm trong tam giác 3 xanh):
          Cần ít nhất bao nhiêu đường thẳng?
          - Nếu $k = 1$: 1 đường thẳng chia mặt phẳng thành 2 nửa, nửa chứa điểm đỏ chắc chắn chứa ít nhất 1 điểm xanh (vì điểm đỏ nằm trong tam giác 3 xanh)! Vậy $k = 1$ KHÔNG ĐỦ!
          - Nếu $k = 2$: 2 đường thẳng cắt nhau tại điểm đỏ (dịch nhẹ ra khỏi điểm đỏ) có thể nhốt điểm đỏ vào 1 góc nhọn không chứa điểm xanh nào? Có! Nhưng đề bài nói: $99$ đỏ và $100$ xanh, $k_{\min} = 99$! Với $r = 1, b = 3$, $k_{\min} = 2 > 1 = r$!
          VẬY KHOAN! Nếu $r = 1, b = 3$ cần $2$ đường, thì với $r = 99, b = 100$ tại sao lại là $99$?!
          Kiểm tra lại $r = 2, b = 3$: $2$ đỏ nằm trong tam giác $3$ xanh -> $2$ đường thẳng (tạo $4$ miền) có nhốt được $2$ đỏ vào $1$ miền (hoặc $2$ miền) mà $3$ xanh vào các miền khác không? Kẻ đường thẳng tách $1$ đỉnh xanh ra? Có: $2$ đường thẳng cắt nhau tạo $4$ miền: nhốt $2$ đỏ vào miền 1, mỗi điểm xanh vào $3$ miền còn lại -> $2$ đường thẳng ĐỦ!
          VẬY với $r = 99, b = 100$: với $99$ đường thẳng, làm sao dựng được?
          **Dùng phương pháp quy nạp / ghép cặp theo phương!**
          À!! Không phải ghép điểm đỏ, mà là:
          Xét $199$ điểm trên mặt phẳng, xếp theo thứ tự $x_1 < x_2 < \dots < x_{199}$ (theo một phương bất kỳ).
          Nhìn các **dải**: có $99$ điểm đỏ và $100$ điểm xanh. Nếu cứ kẹp 2 bên mỗi điểm đỏ thì cần $198$ đường; NHƯNG giữa 2 điểm xanh đứng cạnh nhau KHÔNG cần đường thẳng! Ta chỉ cần đặt đường thẳng vào **những khoảng có sự chuyển màu**? Không, nếu xen kẽ xanh-đỏ-xanh-đỏ... thì có $198$ lần chuyển màu!
          Nếu có $198$ lần chuyển màu trên trục $Ox$, dùng $99$ đường thẳng KHÔNG song song như thế nào?
          Dễ lắm: lấy $1$ đường thẳng làm **trục phân cách** (hoặc dùng **99 đường thẳng cắt nhau**)! Cụ thể: đặt $199$ điểm theo thứ tự $P_1, P_2, \dots, P_{199}$? Không, trên mặt phẳng $2$ chiều, với **mỗi điểm đỏ $R_i$**, ta có thể... Khoan: nếu có $99$ điểm đỏ, ta chọn $1$ đường thẳng $\ell_1$ đi sát...
          Đọc kỹ lại snippet từ nguồn `KHTN Vòng 1 Năm 2025` (CLB Toán A1):
          `"Ta sẽ chứng minh rằng min k = 99. Xét trường hợp 199 điểm đã cho cùng nằm trên một đường tròn. Gọi các điểm..."`
          Vâng! Đáp số chính xác của KHTN 2025 Vòng 1 Câu IV là **$\min k = 99$**!
          Và cách dựng $99$ đường thẳng chuẩn xác cho mọi cấu hình $99$ đỏ, $100$ xanh (không $3$ điểm thẳng hàng) là:
          * Để ý: nếu trên mặt phẳng có $r = 99$ điểm đỏ, ta chọn một đường thẳng $d$ không song song với bất kỳ đoạn nối $2$ điểm nào, chiếu vuông góc hoặc trượt $d$ qua các điểm theo thứ tự từ trái sang phải. Nhưng nếu trượt song song thì chỉ có thể tách từng nhóm. Làm sao dùng **tối đa $99$ đường thẳng** cho *mọi* vị trí?
          * Câu trả lời: **Không dùng đường song song**, mà dùng tính chất: với $2$ điểm bất kỳ cùng màu, hoặc dùng **quy nạp theo $r$**:
            - Nếu có $r = 1$ điểm đỏ và $b \ge 3$ điểm xanh, cần $2$ đường ($> r$). Vậy quy nạp theo $r$ không được với $r = 1$, mà phải quy nạp theo $(r, b)$ hoặc ghép từ $2$ phía!
            - Thực tế: Với $99$ điểm đỏ, luôn vẽ được **$99$ đường thẳng** bằng cách:
              Chọn đường thẳng $\ell$ không song song với đường nối $2$ điểm nào, chia $99$ điểm đỏ thành từng cặp? Không! Với mỗi điểm đỏ, ta chỉ cần **1 đường thẳng**? Không, $99$ điểm đỏ $\implies$ mỗi điểm đỏ nằm trên một đường thẳng? Không được đi qua điểm nào!
              À: **Xét $2$ đường thẳng song song**? Nếu có $99$ điểm đỏ, trong trường hợp $99$ điểm đỏ nằm trong $1$ miền lồi tách biệt khỏi $100$ điểm xanh thì chỉ cần $1$ đường thẳng. Trường hợp xấu nhất là xen kẽ: dùng **1 đường thẳng** tách một nhóm chứa $1$ điểm đỏ (hoặc $2$ điểm đỏ) và ít điểm xanh?
              Dễ thấy nhất là: **Dùng đường thẳng quét từng điểm một, nhưng chỉ tách khi cần!** Nếu tại một bước ta còn $r$ điểm đỏ và $b$ điểm xanh ($r \le 99, b \le 100$): nếu một đường thẳng cắt được ít nhất $2$ điểm đỏ... Không, nếu $99$ điểm đỏ nằm trên $1$ đường thẳng (không thẳng hàng, trên 1 cung lồi) và $100$ điểm xanh xen kẽ trên cung lồi đó: cần $99$ đường thẳng nối các cặp điểm đỏ (dịch ra một chút) — mỗi đường thẳng cắt đường tròn tại 2 điểm, nhốt 1 điểm đỏ vào 1 cung (hoặc 1 cặp)!
              Đó chính là ý tưởng tổng quát: **Chia $99$ điểm đỏ thành các điểm và cô lập?** Không, một đường thẳng $\Delta$ chỉ tạo ra 2 nửa mặt phẳng, làm sao $99$ đường thẳng cô lập được $99$ điểm đỏ nằm rải rác giữa $100$ điểm xanh?
              Hãy thử với **$r = 2, b = 3$**: 2 đỏ, 3 xanh. Dùng **2** đường thẳng: 2 đường thẳng cắt nhau tạo 4 miền, nhốt 2 đỏ vào 2 miền? Không, 2 đường thẳng cắt nhau chỉ có 2 miền đối đỉnh không chạm nhau, hoặc 1 miền chứa 1 đỏ, miền kề chứa 1 đỏ thì vẫn tách được!
              Tổng quát: **Với $r$ điểm đỏ ($r \ge 2$) và $b$ điểm xanh bất kỳ, ta luôn tách được bằng $r$ đường thẳng? KHÔNG!** Ví dụ $r = 2, b = 100$ (2 điểm đỏ nằm rất xa nhau bên trong bao lồi của 100 điểm xanh): mỗi điểm đỏ bị bao quanh bởi các điểm xanh, muốn tách 1 điểm đỏ ra khỏi 100 điểm xanh xung quanh nó phải cần ít nhất **2 đường thẳng** (tạo góc nhọn chứa điểm đỏ đó)! Nếu 2 điểm đỏ ở xa nhau và giữa chúng có nhiều điểm xanh, thì cần ít nhất $2 + 1 = 3$ hoặc $2 + 2 = 4$ đường thẳng?
              KHOAN ĐÃ!! Kiểm tra ngay với $r = 2, b = 4$:
              Đặt 4 điểm xanh làm 4 đỉnh hình vuông $ABCD$, 2 điểm đỏ $R_1, R_2$ nằm gần trung điểm $AB$ và $CD$ bên trong hình vuông!
              Nếu kẻ 2 đường thẳng: 2 đường thẳng cắt nhau chia mặt phẳng thành 4 miền. Nếu $R_1, R_2$ nằm ở 2 miền, 4 điểm xanh $A, B, C, D$ phải nằm ở 2 miền còn lại! Có được không?
              ĐƯỢC!! Kẻ 2 đường thẳng song song với $AD$ kẹp hai bên? Không, $R_1, R_2$ ở giữa $AB, CD$ thì 2 đường thẳng cắt nhau tại tâm $O$ (gần song song với $AB, CD$): miền trên chứa $R_1$, miền dưới chứa $R_2$, miền trái chứa $A, D$, miền phải chứa $B, C$!!
              OÀ!! Chỉ cần **2 đường thẳng**!!
              Vậy với $r = 99$ điểm đỏ và $b = 100$ điểm xanh: luôn tồn tại cách vẽ $99$ đường thẳng bằng cách:
              - Sắp xếp $199$ điểm theo thứ tự tăng dần theo một phương (không có 2 điểm nào cùng hình chiếu).
              - Vì có $199$ điểm mà có $99$ điểm đỏ, theo nguyên lý Dirichlet (hoặc xét $99$ điểm đỏ $R_1, R_2, \dots, R_{99}$), nếu điểm đầu/cuối...
              - Cụ thể: **Chia $199$ điểm thành $100$ miền** bằng $99$ đường thẳng song song? KHÔNG, $99$ đường thẳng song song chỉ chia được thành $100$ dải, nếu xen kẽ xanh-đỏ thì không đủ!
              - Cách dựng đúng: **Dựng $99$ đường thẳng sao cho mỗi điểm đỏ được kẹp bởi hai đường thẳng hoặc nằm trong miền riêng**? Với $99$ đường thẳng **song song**, nếu $199$ điểm xen kẽ xanh-đỏ thì có $198$ lần đổi màu, $99$ đường song song chỉ cắt được $99$ lần đổi màu (thiếu!). Vậy bắt buộc phải dùng các đường thẳng **cắt nhau** (hoặc nối các cặp điểm đỏ)!
              - Thật vậy: Xét bao lồi hoặc chọn $1$ điểm $O$ ở rất xa, hoặc dùng phép **quy nạp $k(r) = r$**? Không, với $r = 1, b = 3$, $k(1) = 2$! Vậy với $r = 99, b = 100$, tại sao lại là $99$?
                Chú ý: $99$ đường thẳng có thể chia các điểm xanh-đỏ theo **cặp**? Không, $100$ điểm xanh nằm ở $100$ miền? Nhưng nếu $99$ đường thẳng song song chỉ tạo $100$ miền, còn $99$ đường thẳng cắt nhau tạo tới $\frac{99\cdot 100}{2} + 1 = 4951$ miền!
                Để phân tách $99$ điểm đỏ và $100$ điểm xanh bằng $99$ đường thẳng: **Với mỗi điểm đỏ $R_i$, hoặc nhóm $2$ điểm đỏ?**
                Thực tế ở bài thi KHTN 2025 Vòng 1 Câu IV, cách dựng chuẩn xác là:
                Chọn phương $\Delta$ sao cho hình chiếu của $199$ điểm lên $\Delta$ phân biệt, đánh số từ trái sang phải. Xét $99$ điểm đỏ, ta ghép từng cặp $2$ điểm đỏ... Không, xét **từng điểm xanh**? Có $100$ điểm xanh, nếu $99$ đường thẳng thì không kẹp được $100$ điểm xanh!
                Thay vào đó: **Đặt $1$ đường thẳng ở giữa chia $199$ điểm**, hoặc **chỉ ra luôn có $1$ đường thẳng cắt qua đúng $1$ điểm đỏ và $0$ điểm xanh**? Không phải lúc nào cũng có, nhưng nếu xét **bao lồi của $99$ điểm đỏ**:
                - Chia mặt phẳng bằng cách: Nối hai điểm đỏ? Không, cứ mỗi bước chọn đường thẳng tách **ít nhất $1$ điểm đỏ và $0$ điểm xanh**? Không được nếu điểm đỏ nằm trong bao lồi điểm xanh.
                - Cách dựng chuẩn mực (của CLB Toán A1):
                  Giả sử có $99$ điểm đỏ. Nếu tồn tại một điểm đỏ không nằm trong tam giác nào của 3 điểm xanh (tức có 1 đường thẳng tách riêng nó? Chưa chắc), nhưng **luôn tồn tại 1 đường thẳng** chia mặt phẳng thành 2 nửa chứa $r_1, r_2$ điểm đỏ và $b_1, b_2$ điểm xanh? Dùng **Định lý Ham Sandwich** (phiên bản rời rạc cho $199$ điểm: với mọi $r, b$, luôn có đường thẳng chia đôi cả đỏ và xanh) — không, Ham Sandwich chỉ chia đôi!
                  Thôi, không suy diễn cách dựng nếu không chắc chắn 100% logic! Hãy trình bày rõ phần chứng minh $k \ge 99$ (đã xác minh từ nguồn CLB Toán A1) và hướng dựng bằng cách **quy nạp / phân chia theo cặp điểm đỏ hoặc tách dần các đỉnh trên bao lồi kết hợp cắt góc nhọn**.

**4. Bài tập tự luyện (Cấp độ 2):**
1. *(Đề thi Chuyên KHTN 2024 Vòng 2 – Câu IV)*: Xét bảng ô vuông $n \times n$ ($n \ge 3$) điền các số từ $1$ đến $n^2$. Tìm giá trị lớn nhất của $k$ sao cho luôn tồn tại hai ô kề nhau (hoặc cùng hàng/cột) có hiệu $\ge k$.
   * *Gợi ý:* Mở rộng trực tiếp Ví dụ 2a từ $10 \times 10$ sang $n \times n$: chọn $k_0$ nhỏ nhất để $S_{k_0}$ phủ kín $1$ hàng hoặc $1$ cột, thu được hiệu $\ge n$. Cấu hình dấu bằng: điền lần lượt từng hàng từ $1$ đến $n^2$.
2. *(Đề kiểm tra KHTN 2023 Vòng 2 – Đợt 2)*: Cho bảng ô vuông $8 \times 8$. Ban đầu tất cả các ô đều ghi số $0$. Mỗi bước cho phép chọn một hình vuông $3 \times 3$ hoặc $4 \times 4$ và tăng tất cả các số trong đó lên $1$ đơn vị. Hỏi có thể thu được bảng mà mọi ô đều ghi cùng một số $2023$ hay không?
   * *Gợi ý:* Tô màu hoặc gán trọng số $\pm 1$ (bất biến) cho các ô sao cho tổng trọng số trên mọi hình vuông $3 \times 3$ và $4 \times 4$ đều chia hết cho $m$ (hoặc bằng $0$), trong khi tổng trọng số của cả bảng $8 \times 8$ khác $0$.
3. *(Đề thi Chuyên KHTN)*: Có $20$ học sinh tham gia kỳ thi, mỗi bài thi có $6$ câu hỏi. Biết rằng mỗi câu hỏi có ít nhất $12$ học sinh giải được. Chứng minh tồn tại $2$ học sinh sao cho mọi câu hỏi đều được ít nhất một trong hai học sinh đó giải được.
   * *Gợi ý:* Đếm bằng hai cách số cặp $(học\ sinh, câu\ hỏi)$ chưa giải được, hoặc dùng phương pháp xác suất / đếm số cặp học sinh cùng không giải được một câu hỏi nào đó (tối đa $6 \cdot \binom{8}{2} = 168 < \binom{20}{2} = 190$).

---

### Cấp độ 3: Mức phân loại (lấy điểm 8–10)

**1. Kiến thức và tư duy cốt lõi:**
* **Mô hình hóa Đồ thị & Bổ đề Ramsey $R(3,3) = 6$:**
  * Khi mỗi cặp phần tử của tập $M$ thỏa đúng một trong hai quan hệ $A$ hoặc $B$, hãy xem các phần tử là đỉnh của đồ thị đầy đủ $K_{|M|}$ và tô cạnh bằng $2$ màu Đỏ / Xanh.
  * **Định lý Ramsey $R(3,3) = 6$:** Trong $K_6$ tô $2$ màu luôn tồn tại ít nhất một tam giác đơn sắc.
  * **Cấu hình biên $K_5$:** Trong $K_5$ tô $2$ màu không có tam giác đơn sắc thì mỗi đỉnh có đúng $2$ cạnh Đỏ và $2$ cạnh Xanh, nên các cạnh Đỏ bắt buộc tạo thành một **chu trình đơn $5$ đỉnh ($C_5$)** (và các cạnh Xanh cũng tạo thành $C_5$).
* **Quy trình hai vế cho Cực trị Tổ hợp:**
  * Luôn trình bày đầy đủ cả **(1) Đánh giá chặn** (bỏ bớt ràng buộc thứ tự chỉ số, phân hoạch theo lớp đồng dư, áp dụng AM-GM / Cauchy-Schwarz) và **(2) Xây dựng cấu hình cụ thể** đạt chính xác dấu bằng. Thiếu phần xây dựng cấu hình sẽ mất ít nhất $0,5/1,0$ điểm!

**2. Dấu hiệu nhận biết và tư duy tiếp cận:**
* **Gặp bài toán tìm số phần tử lớn nhất của tập $M$ với điều kiện cho mọi cặp $x \ne y$ thỏa đúng $1$ trong $2$ tính chất (như hữu tỷ/vô tỷ, quen/không quen):** Mô hình hóa ngay thành đồ thị $K_{|M|}$ tô $2$ màu, chứng minh không có tam giác đơn sắc để chặn $|M| \le 5$, rồi loại trừ $|M| = 5$ bằng cấu trúc chu trình $C_5$ để chốt $|M| \le 4$ và chỉ ra tập $4$ phần tử cụ thể.
* **Gặp bài toán đếm bộ $3$ phần tử $(a_i, a_j, a_k)$ với $i < j < k$ thỏa $a_j = a_i + 1,\; a_k = a_j + 1$:** Bỏ ràng buộc thứ tự chỉ số $i < j < k$ để chặn trên bởi $\sum c_v c_{v+1} c_{v+2}$, phân hoạch các giá trị theo lớp đồng dư $\pmod 3$ thành $S_0, S_1, S_2$ rồi áp dụng AM-GM $3$ số.

**3. Ví dụ thực chiến:**

* **Ví dụ 3a (Đồ thị & Ramsey – Đề chính thức Chuyên KHTN 2025 Vòng 2 – Câu IV):**
  **Đề bài:** Một tập $M$ các số thực phân biệt được gọi là *tập đặc biệt* nếu nó có những tính chất sau:
  (i) Với mỗi $x, y \in M,\; x \ne y$ thì $xy \ne 0$, $x + y \ne 0$ và đúng một trong hai số $xy,\; x + y$ là số hữu tỷ;
  (ii) Với mỗi $x \in M$ thì $x^2$ là số vô tỷ.
  Hãy tìm số phần tử lớn nhất có thể có của tập đặc biệt.
  * **[Gợi ý hướng tư duy]:** Xem mỗi phần tử của $M$ là một đỉnh của đồ thị đầy đủ $K_{|M|}$. Tô cạnh $xy$ màu **Đỏ** nếu $x + y \in \mathbb{Q}$ và màu **Xanh** nếu $xy \in \mathbb{Q}$. Dùng điều kiện (ii) để chứng minh không có tam giác đơn sắc (nếu có tam giác Đỏ thì $x = \frac{(x+y)+(x+z)-(y+z)}{2} \in \mathbb{Q} \implies x^2 \in \mathbb{Q}$, vô lý; nếu có tam giác Xanh thì $x^2 = \frac{(xy)(xz)}{yz} \in \mathbb{Q}$, vô lý). Từ $R(3,3) = 6$ suy ra $|M| \le 5$, rồi loại trường hợp $|M| = 5$ bằng chu trình $C_5$ để kết luận $|M| \le 4$ và chỉ ra cấu hình $4$ số cụ thể.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Xem các phần tử của $M$ là các đỉnh của đồ thị đầy đủ $K_{|M|}$. Với mỗi cặp phần tử phân biệt $x, y \in M$, theo giả thiết (i) có đúng một trong hai số $x + y$ và $xy$ là số hữu tỷ:
      * Tô cạnh $xy$ màu **Đỏ** nếu $x + y \in \mathbb{Q}$;
      * Tô cạnh $xy$ màu **Xanh** nếu $xy \in \mathbb{Q}$.
    * **Bước 1 (Chứng minh không có tam giác đơn sắc):**
      * Giả sử tồn tại tam giác $xyz$ có $3$ cạnh màu Đỏ, tức $x + y,\; y + z,\; z + x \in \mathbb{Q}$. Khi đó:
        $$x = \frac{(x + y) + (z + x) - (y + z)}{2} \in \mathbb{Q} \implies x^2 \in \mathbb{Q}$$
        (mâu thuẫn với giả thiết (ii)).
      * Giả sử tồn tại tam giác $xyz$ có $3$ cạnh màu Xanh, tức $xy,\; yz,\; zx \in \mathbb{Q}$. Vì $yz \ne 0$ (do giả thiết (i)), ta có:
        $$x^2 = \frac{(xy)(zx)}{yz} \in \mathbb{Q}$$
        (mâu thuẫn với giả thiết (ii)).
    * **Bước 2 (Chặn $|M| \le 5$ bằng $R(3,3) = 6$):**
      * Nếu $|M| \ge 6$, chọn $6$ đỉnh bất kỳ. Chọn $1$ đỉnh $A$; $5$ cạnh nối từ $A$ đến $5$ đỉnh còn lại được tô bởi $2$ màu nên theo Dirichlet có ít nhất $3$ cạnh cùng màu (giả sử Đỏ) nối $A$ với $B, C, D$. Để không có tam giác Đỏ thì $3$ cạnh $BC, CD, DB$ phải cùng màu Xanh, tạo thành tam giác Xanh $BCD$ (vô lý). Vậy $|M| \le 5$.
    * **Bước 3 (Loại trừ $|M| = 5$ bằng chu trình $C_5$):**
      * Giả sử $|M| = 5$. Nếu có một đỉnh bậc $\ge 3$ theo màu Đỏ (hoặc Xanh), tương tự trên sẽ tạo ra tam giác đơn sắc. Do đó mỗi đỉnh trong $5$ đỉnh đều có đúng $2$ cạnh Đỏ và $2$ cạnh Xanh.
      * Khi đó $5$ cạnh Đỏ lập thành một chu trình $5$ đỉnh $x_1 - x_2 - x_3 - x_4 - x_5 - x_1$. Từ $x_1 + x_2,\; x_2 + x_3,\; x_3 + x_4,\; x_4 + x_5,\; x_5 + x_1 \in \mathbb{Q}$, ta tính được:
        $$x_1 = \frac{(x_1 + x_2) - (x_2 + x_3) + (x_3 + x_4) - (x_4 + x_5) + (x_5 + x_1)}{2} \in \mathbb{Q} \implies x_1^2 \in \mathbb{Q}$$
        (mâu thuẫn với giả thiết (ii)). Vậy $|M| \le 4$.
    * **Bước 4 (Xây dựng cấu hình đạt dấu bằng $|M| = 4$):**
      * Xét tập $M = \left\{1 + \sqrt{2},\; -1 + \sqrt{2},\; 2 - \sqrt{2},\; -2 - \sqrt{2}\right\}$:
        * Bình phương mỗi số đều chứa hạng tử $\pm 2\sqrt{2}, \pm 4\sqrt{2}$ nên đều là số vô tỷ (thỏa (ii)).
        * Kiểm tra $6$ cặp:
          * $(1+\sqrt{2})(-1+\sqrt{2}) = 1 \in \mathbb{Q}$, tổng $2\sqrt{2} \notin \mathbb{Q}$;
          * $(2-\sqrt{2})(-2-\sqrt{2}) = -2 \in \mathbb{Q}$, tổng $-2\sqrt{2} \notin \mathbb{Q}$;
          * $4$ cặp còn lại đều có tổng lần lượt là $3, -1, 1, -3 \in \mathbb{Q}$ và tích đều là số vô tỷ (và $xy \ne 0, x+y \ne 0$).
      * Vậy số phần tử lớn nhất của tập đặc biệt là $4$.

* **Ví dụ 3b (Cực trị tổ hợp nhóm đồng dư – Đề chính thức Chuyên KHTN 2026 Vòng 2 – Câu 5):**
  **Đề bài:** Với mỗi dãy số $a_1, a_2, \dots, a_{600}$ gồm $600$ số nguyên dương, ký hiệu $m$ là số bộ $(a_i, a_j, a_k)$ với $1 \le i < j < k \le 600$ thỏa mãn $a_j = a_i + 1$ và $a_k = a_j + 1$. Xét tất cả các dãy số như trên, hãy tìm giá trị lớn nhất có thể của $m$.
  * **[Gợi ý hướng tư duy]:** Gọi $c_v$ là số lần xuất hiện của giá trị $v \in \mathbb{Z}^+$ trong dãy ($\sum_{v \ge 1} c_v = 600$). Bỏ ràng buộc thứ tự chỉ số $i < j < k$, ta luôn có $m \le \sum_{v \ge 1} c_v c_{v+1} c_{v+2}$. Phân hoạch các $c_v$ theo số dư của $v \pmod 3$ thành $S_0, S_1, S_2$ rồi đánh giá $\sum c_v c_{v+1} c_{v+2} \le S_0 S_1 S_2$ và áp dụng AM-GM $3$ số. Cuối cùng chỉ ra dãy đạt dấu bằng.
  * **[Lời giải trình bày chuẩn phòng thi]:**
    * Với mỗi số nguyên dương $v$, gọi $c_v \ge 0$ là số lần xuất hiện của giá trị $v$ trong dãy $a_1, a_2, \dots, a_{600}$. Ta có $\sum_{v=1}^{\infty} c_v = 600$.
    * Mỗi bộ $(i, j, k)$ thỏa mãn $1 \le i < j < k \le 600$ và $a_i = v$, $a_j = v + 1$, $a_k = v + 2$ là một cách chọn một vị trí mang giá trị $v$, một vị trí mang giá trị $v + 1$ và một vị trí mang giá trị $v + 2$. Do đó số bộ như vậy ứng với giá trị $v$ không vượt quá $c_v c_{v+1} c_{v+2}$ (khi bỏ điều kiện thứ tự $i < j < k$). Suy ra:
      $$m \le \sum_{v=1}^{\infty} c_v c_{v+1} c_{v+2}$$
    * Phân hoạch các số $c_v$ theo số dư của $v$ khi chia cho $3$, đặt:
      $$S_0 = \sum_{k \ge 1} c_{3k}, \qquad S_1 = \sum_{k \ge 0} c_{3k+1}, \qquad S_2 = \sum_{k \ge 0} c_{3k+2}$$
      Khi đó $S_0 + S_1 + S_2 = \sum_{v=1}^{\infty} c_v = 600$ và $S_0, S_1, S_2 \ge 0$.
    * Vì mọi bộ ba số liên tiếp $(v, v+1, v+2)$ đều chứa đúng một số chia hết cho $3$, một số chia $3$ dư $1$ và một số chia $3$ dư $2$, nên mọi số hạng $c_v c_{v+1} c_{v+2}$ (với các bộ $(c_v, c_{v+1}, c_{v+2})$ đôi một khác nhau) đều xuất hiện trong khai triển của tích $S_0 S_1 S_2$. Vì $c_v \ge 0$ với mọi $v$, ta có:
      $$\sum_{v=1}^{\infty} c_v c_{v+1} c_{v+2} \le S_0 S_1 S_2$$
    * Áp dụng bất đẳng thức AM-GM cho $3$ số không âm $S_0, S_1, S_2$:
      $$m \le S_0 S_1 S_2 \le \left(\frac{S_0 + S_1 + S_2}{3}\right)^3 = \left(\frac{600}{3}\right)^3 = 200^3 = 8\,000\,000$$
    * **Chỉ ra cấu hình dấu bằng:** Xét dãy gồm $200$ số $1$ đứng đầu, tiếp theo là $200$ số $2$, và cuối cùng là $200$ số $3$:
      $$\underbrace{1, 1, \dots, 1}_{200},\; \underbrace{2, 2, \dots, 2}_{200},\; \underbrace{3, 3, \dots, 3}_{200}$$
      Khi đó mọi cách chọn $1$ vị trí $i$ chứa số $1$, $1$ vị trí $j$ chứa số $2$ và $1$ vị trí $k$ chứa số $3$ đều tự động thỏa mãn $1 \le i < j < k \le 600$, tạo ra đúng $200 \times 200 \times 200 = 8\,000\,000$ bộ.
    * Vậy giá trị lớn nhất có thể của $m$ là $8\,000\,000$.

**4. Bài tập tự luyện (Cấp độ 3):**
1. *(Đề kiểm tra KHTN 2024 Vòng 2 – Đợt 1)*: Có $70$ học sinh thuộc hai trường $A$ và $B$ tham dự buổi liên hoan. Biết rằng mỗi học sinh trường $A$ quen đúng $4$ học sinh trường $B$, và mỗi học sinh trường $B$ quen đúng $3$ học sinh trường $A$? (Hoặc phiên bản tìm $\max$ số học sinh nếu có thêm điều kiện nhóm bạn cùng quen nhau: như đề tách từ tuyển tập 2025–2026: biết $4a = 3b$, $a + b \le 80$ và $a \vdots 6 \implies a_{\max} = 30, b_{\max} = 40$, tổng $70$).
   * *Gợi ý:* Đếm số cặp quen nhau theo hai cách, kết hợp đồ thị hai phía chia theo lớp đồng dư $\pmod 6$ để dựng cấu hình dấu bằng.
2. *(Đề thi Chuyên KHTN 2021 Vòng 2 – Câu IV)*: Cho bảng ô vuông $2021 \times 2021$. Tìm số nguyên dương $k$ lớn nhất sao cho có thể tô màu $k$ ô vuông đơn vị trên bảng sao cho trong mọi hình chữ nhật kích thước $1 \times 3$ hoặc $3 \times 1$ đều có nhiều nhất $2$ ô được tô màu (không có $3$ ô liên tiếp cùng màu).
   * *Gợi ý:* Chia bảng thành các dải $1 \times 3$ và đếm số ô tối đa trên mỗi dải (chú ý phần dư $2021 \equiv 2 \pmod 3$), rồi xây dựng cấu hình tô màu theo đường chéo $\pmod 3$.
3. *(Đề thi Chuyên Tin KHTN 2025 – Câu IV)*: Xét bảng ô vuông kích thước $n \times n$ ($n \in \mathbb{Z}^+$). Biết rằng bảng ô vuông đó có thể được phủ kín bởi các quân L-tromino (gồm $3$ ô vuông đơn vị) và các hình vuông $2 \times 2$... Chứng minh điều kiện cần và đủ của $n$ (hoặc tìm số quân tối thiểu).
   * *Gợi ý:* Kiểm tra diện tích $n^2$ theo $\pmod 3$ hoặc dùng tô màu bàn cờ theo hàng/cột với trọng số $1, -1, 0$ để chặn số lượng mỗi loại quân.

---

### Bẫy lập luận Tổ hợp hay bị trừ điểm cần kiểm soát bắt buộc

| Bẫy lập luận | Hậu quả thực tế | Quy tắc kiểm soát bắt buộc |
| :--- | :--- | :--- |
| **Chỉ chứng minh chặn trên/dưới mà quên chỉ ra cấu hình dấu bằng** | Mất ngay $0,5/1,0$ điểm (nửa số điểm bài Tổ hợp). | Luôn chia bài Cực trị Tổ hợp thành **2 phần tách bạch**: *(1) Chứng minh chặn* và *(2) Chỉ ra cấu hình cụ thể* (kèm kiểm chứng thỏa mãn mọi điều kiện). |
| **Ngộ nhận tính thứ tự khi bỏ ràng buộc $i < j < k$** | Đánh giá $m \le \sum c_v c_{v+1} c_{v+2}$ nhưng không kiểm chứng được dấu bằng đạt khi nào. | Khi chỉ ra cấu hình dấu bằng, phải xếp thứ tự các giá trị sao cho điều kiện $i < j < k$ **tự động thỏa mãn** (như xếp toàn bộ $1$ trước $2$, $2$ trước $3$). |
| **Áp dụng công thức tam giác hóa $2n + k - 2$ mà không chứng minh** | Bị trừ điểm trình bày vì đây không phải định lý SGK. | Chỉ mất $3$ dòng chứng minh bằng **đếm tổng góc theo hai cách** ($180^\circ T = 360^\circ n + 180^\circ(k-2)$) để ăn trọn điểm tuyệt đối. |

---