"use client"

import LayoutComponent from "@/component/layout/layout";


 

// โค้ดของ CalenderPage ที่เรียกใช้ LayoutComponent
const CalenderPage = () => {
    return (
      <LayoutComponent>
        <div style={{ padding: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>หน้าปฏิทิน</h1>
          <p>นี่คือเนื้อหาของหน้าปฏิทินที่แสดงอยู่ภายใน Layout</p>
        </div>
      </LayoutComponent>
    );
  };
  
  export default CalenderPage;
  



