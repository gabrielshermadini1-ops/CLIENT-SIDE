import { Link } from 'react-router-dom';
import UiIcon from '../components/UiIcon';

function AboutPage() {
  return (
    <section className="about-page" aria-label="TOLI-ს შესახებ">
      <header className="about-hero">
        <span className="hero-tag">Smart Choices. Better Phones.</span>
        <h1>TOLI</h1>
        <p className="about-lead">
          TOLI არის ქართული ციფრული პლატფორმა, რომელიც მეორადი სმარტფონების
          შეძენას უფრო მარტივს, გამჭვირვალესა და უსაფრთხოს ხდის.
        </p>
        <p className="about-sublead">
          ჩვენი მიზანია, მომხმარებლებს მივაწოდოთ სანდო ინფორმაცია მეორადი
          ტელეფონების შესახებ და დავეხმაროთ მათ სწორი გადაწყვეტილების მიღებაში.
        </p>
      </header>

      <section className="about-section">
        <h2 className="section-title">რას გთავაზობთ TOLI?</h2>
        <div className="about-offers-grid">
          <article className="about-card">
            <div className="about-card-header">
              <span className="about-card-icon" aria-hidden="true">
                <UiIcon name="tag" />
              </span>
              <h3>ABC Condition System</h3>
            </div>
            <p>
              ჩვენ შევიმუშავეთ ტელეფონების ვიზუალური და ტექნიკური მდგომარეობის
              შეფასების სისტემა, რომელიც მოწყობილობებს სამ კატეგორიად ყოფს:
            </p>
            <ul className="about-grades-list">
              <li>
                <span className="condition-badge-inline condition-a">A Grade</span>
                <span>
                  ძალიან კარგი მდგომარეობა, მინიმალური გამოყენების ნიშნებით.
                </span>
              </li>
              <li>
                <span className="condition-badge-inline condition-b">B Grade</span>
                <span>
                  კარგი მდგომარეობა, მცირე ვიზუალური ან ტექნიკური
                  ნაკლოვანებებით.
                </span>
              </li>
              <li>
                <span className="condition-badge-inline condition-c">C Grade</span>
                <span>შესამჩნევი დაზიანებები ან გამოყენების კვალი.</span>
              </li>
            </ul>
          </article>

          <article className="about-card">
            <div className="about-card-header">
              <span className="about-card-icon" aria-hidden="true">
                <UiIcon name="bot" />
              </span>
              <h3>AI Assistant</h3>
            </div>
            <p>
              TOLI-ში ინტეგრირებული ხელოვნური ინტელექტის ასისტენტი
              მომხმარებლებს ეხმარება ტელეფონის შერჩევაში, ტექნიკური
              მახასიათებლების გაგებასა და სასურველი მოწყობილობის პოვნაში.
            </p>
          </article>

          <article className="about-card">
            <div className="about-card-header">
              <span className="about-card-icon" aria-hidden="true">
                <UiIcon name="scale" />
              </span>
              <h3>Phone Comparison</h3>
            </div>
            <p>
              ჩვენი შედარების სისტემა საშუალებას გაძლევთ შეადაროთ სხვადასხვა
              მოდელი ტექნიკური მახასიათებლებითა და სპეციალური Score სისტემით.
              დამატებით, VS ცხრილი ნათლად გაჩვენებთ, რომელ მოწყობილობას აქვს
              უპირატესობა კონკრეტულ კატეგორიაში.
            </p>
          </article>
        </div>
      </section>

      <section className="about-two-col">
        <article className="about-card">
          <h3>ჩვენი მისია</h3>
          <p>
            გვინდა, მეორადი სმარტფონების ბაზარი საქართველოში უფრო გამჭვირვალე და
            მომხმარებელზე ორიენტირებული გავხადოთ. TOLI აერთიანებს ტექნოლოგიას,
            ხელოვნურ ინტელექტსა და ინფორმირებულ არჩევანს ერთ სივრცეში.
          </p>
        </article>

        <article className="about-card">
          <h3>პროექტის შესახებ</h3>
          <p>
            TOLI ხორციელდება TBC-ისა და GeoLab-ის ფარგლებში, რაც წარმოადგენს
            შესაძლებლობას, შევქმნათ ინოვაციური ქართული ტექნოლოგიური პროექტი და
            განვავითაროთ ციფრული სერვისები ადგილობრივი ბაზრისთვის.
          </p>
          <div className="about-partner-box">
            <img
              src="/tbc-logo.png"
              alt="თიბისი • TBC"
              className="footer-partner-logo"
            />
          </div>
        </article>
      </section>

      <div className="about-closing">
        <div>
          <h2>TOLI — Technology. Transparency. Trust.</h2>
          <p>აირჩიე ჭკვიანურად. შეიძინე ინფორმირებულად.</p>
        </div>
        <Link to="/" className="refresh-btn hero-btn">
          პროდუქტების ნახვა
        </Link>
      </div>
    </section>
  );
}

export default AboutPage;
