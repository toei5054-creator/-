async function sendToLINE(setSize,toppings,total){
  const token = "136c3d8b5335775c8345cc9c54ee51ea";
  const secret = "46374c188eadf542cb7f4d50b3a2c759";
  const msg = `🔥 ออเดอร์ใหม่จากลูกค้า\nชุด: ${setSize}\nท็อปปิ้ง: ${toppings.join(', ')||'ไม่มี'}\nยอดรวม: ${total} บาท\nชำระเงินแล้ว`;

  try{
    const res = await fetch("https://api.line.me/v2/bot/message/push",{
      method:"POST",
      headers:{
        "Content-Type":"application/json",
        "Authorization":"Bearer "+token
      },
      body:JSON.stringify({
        to:"Uxxxxxxxxxxxx", // TODO: ใส่ userId หรือ groupId ของร้าน
        messages:[{ type:"text", text: msg }]
      })
    });
    if(res.ok){
      alert("ส่งออเดอร์เข้า LINE เรียบร้อยแล้ว!");
      window.location.href='index.html';
    }else{
      alert("ส่งเข้า LINE ไม่สำเร็จ ตรวจสอบ token หรือ userId");
    }
  }catch(err){
    alert("เกิดข้อผิดพลาด: "+err.message);
  }
}
