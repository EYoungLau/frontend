import Section from '../components/Section';
import Card from '../components/Card';
import imgStudents from '../assets/Student111.jpg';
import imgTeacher from '../assets/Teacher11.jpg';

export default function About(){
  return (
    <main>
      <Section title="關於我們">
        <div className="cards-container">
          <Card title="關於我們">
            <p>Time Super Education 成立於 2018 年，總部位於香港，致力於為 幼兒、小學生和中學生 提供全面的學術輔導和課外活動支持。我們秉持「全齡段終身教育規劃」的核心理念，提供涵蓋幼兒教育、小學基礎教育、中學課程輔導及升學規劃的多元服務，滿足不同年齡段學生的學習需求。</p>
              <p>本補習社以高度關愛與尊重為基礎，透過適度的挑戰和全方位支援，幫助學生建立自信與自重，確立清晰的人生目標，學會欣賞和珍惜生命。</p>
              <p>我們最大的特色，是一支專業、有使命感的教師團隊，與家長保持緊密合作，在愉快、安全而充滿關懷的環境中，讓學生安心學習、敢於發問，並對補習社產生強烈的歸屬感。</p>
          </Card>

          <Card title="核心價值">
            <p>透過適度的挑戰，讓學生在安全的環境中發展個人特質與自信，學會主動面對學校與未來的各種挑戰，持續自強。</p>
              <p>我們相信，孩子不是要被保護離開挑戰，而是要在有準備、有隊友、有老師帶隊的情況下，一步一步學會自己過關。</p>
              <p>我們深信每位學生都有獨特潛能。課程設計按步引導學生發掘和運用個人專長與興趣，把所學連結到學業與日常生活。透過多元而具啟發性的學習經歷及正向人際互動，我們培養良好的學習態度、解難與應變能力，為升讀下一階段及未來發展打下穩固基礎。</p>
          </Card>
        </div>
      </Section>

      {/* Images moved out from cards: show them below the About section */}
      <div className="about-images">
        <img src={imgTeacher} alt="teacher" />
        <img src={imgStudents} alt="students" />
      </div>
    </main>
  );
}
