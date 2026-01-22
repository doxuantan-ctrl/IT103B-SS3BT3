let giaHanThanhCong = 0
let giaHanThatBai = 0

while(true){
    let yeuCauGiaHan = prompt("Có yêu cầu gia hạn mới không ")
    let giaHan = yeuCauGiaHan.toLowerCase()

    if (giaHan === "không") {
        alert("Kết thúc chương trình")
        console.log(`Số lần gia hạn thành công: ${giaHanThanhCong}`)
         console.log(`Số lần gia hạn thất bại: ${giaHanThatBai}`)
        break
    } 
    
    if(giaHan === "có") {
        alert("tiếp tục xử lý")

        let name = prompt("Nhập tên bạn đọc")
        let nameBook = prompt("Nhập tên sách")

        let soNgayDaMuon
        do {
             soNgayDaMuon = +prompt("Nhập số ngày đã mượn ()>= 1)")
        } while (soNgayDaMuon < 1);
       

        let soNgayGiaHan 
        do {
            soNgayGiaHan = +prompt("Nhập số ngày gia hạn (>= 1)")
        } while (soNgayGiaHan < 1);

        let tongSoNgay = soNgayDaMuon + soNgayGiaHan

        if(tongSoNgay > 60 ){
            console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa")
            giaHanThatBai++
        }else if(soNgayDaMuon > 45){
            console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)")
            giaHanThatBai++
        }else if(tongSoNgay <= 30){
            console.log("Gia hạn thành công")
            giaHanThanhCong++
        }else{
            console.log("Không đủ điều kiện gia hạn");
            giaHanThatBai++;
        }
    }
}







