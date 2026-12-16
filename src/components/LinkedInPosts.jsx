import React from 'react';
import './shared.css';
import './LinkedInPosts.css';
import linkedInPostImage from '../assets/Linkdin-1.png';
import linkedInPostImage2 from '../assets/Linkdin-2.png';
import linkedInPostImage3 from '../assets/Linkdin-3.png';
import linkedInPostImage4 from '../assets/Linkdin-4.png';
import linkedInPostImage5 from '../assets/Linkdin-5.png';
import linkedInPostImage6 from '../assets/Linkdin-6.png';
import linkedInPostImage7 from '../assets/Linkdin-7.png';
import linkedInPostImage8 from '../assets/Linkdin-8.png';
import linkedInPostImage9 from '../assets/Linkdin-9.jpg';
import linkedInPostImage10 from '../assets/Linkdin-10.png';



const linkedInPosts = [
  {
    id: 1,
    title: 'Ph.D. Orientation Program | Summer Session: 2026–27 | Sep., 12, 2026 as Deputy Director (Research)',
    image: linkedInPostImage,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_phd-orientation-program-summer-session-ugcPost-7504968021447446529-mAmA?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ&utm_campaign=whatsapp'
  },
  {
    id: 2,
    title: 'Research Publication in WoS-SCI: International Journal of Aeronautical and Space Sciences (Springer Nature) on Sep. 11, 2026.',
    image: linkedInPostImage2,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_i-am-delighted-to-share-latest-research-share-7504922262861545473-tTLz/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 3,
    title: 'MoU with Lexgin IP LLP, Noida to Strengthen Innovation and Intellectual Property (IP) Ecosystem.',
    image: linkedInPostImage3,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_shri-ramswaroop-memorial-university-barabanki-ugcPost-7461469812607721472-INDU/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 4,
    title: '4.	Research Publication in WoS-SCI: Progress In Electromagnetics Research M, Vol. 139, 104-114, 2026. ',
    image: linkedInPostImage4,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_i-am-delighted-to-share-that-on-teachers-share-7502054527366225920-bTkA/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 5,
    title: '5.	Antenna Design-Patent-Publication in WoS-SCI: Progress In Electromagnetics Research M.',
    image: linkedInPostImage5,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_i-am-delighted-to-share-research-work-antenna-share-7407439787433000961-ca41?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ&utm_campaign=whatsapp'
  },
  {
    id: 6,
    title: '6.	Research Publication in Scopus: International Journal of Microwave and Optical Technology, Vol. 21, No. 4, July 2026.',
    image: linkedInPostImage6,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_i-am-delighted-to-share-my-research-publication-share-7479919758226886657-b-y-/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 7,
    title: '7.	Silver Jubilee Reunion- B.Tech. Batch 2001; April 11, 2026.',
    image: linkedInPostImage7,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_silver-jubilee-reunion-btech-batch-2001-ugcPost-7449720253728837632-AVBf/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 8,
    title: '8.	Launch of Two Academic Journals, Creating a History and Marking a Milestone in SRMU’s Research Journey as Editor of the Journal.',
    image: linkedInPostImage8,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_shri-ramswaroop-memorial-university-launches-ugcPost-7530341545745563648-EIpo/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 9,
    title: 'Design Patent–“IOT BASED GARBAGE BIN WITH ALERT SYSTEM” with Design No. 515230-001',
    image: linkedInPostImage9,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_i-am-delighted-to-share-that-our-design-patent-share-7516541063872909313-M9ZX/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },
  {
    id: 10,
    title: 'Research Publication in WoS-SCI Journal- IET Electrical Systems in Transportation.',
    image: linkedInPostImage10,
    url: 'https://www.linkedin.com/posts/dr-alkesh-agrawal-0050a9172_i-am-delighted-to-share-my-latest-publication-ugcPost-7537930387394789376-lukw/?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAACjyxsUBfA5NivwsczNDqZ4u31fv0Y2FwSQ'
  },

];

const LinkedInPosts = () => {
  return (
    <div id="linkedin-posts" className="page-container linkedin-posts-page">
      <div className="linkedin-posts-header">
        <p className="linkedin-posts-label">Connect & Share</p>
        <h1 className="page-title">LinkedIn Posts</h1>
        <p className="linkedin-posts-intro">
          {/* Updates, research highlights, and events from LinkedIn. */}
        </p>
      </div>

      <section className="award-list-section" aria-label="LinkedIn post links">
        <div className="linkedin-posts-grid">
          {linkedInPosts.map((post) => (
            <article key={post.id} className="linkedin-post-card">
              <div className="linkedin-post-card-header">
                <span className="linkedin-post-badge">LinkedIn</span>
                <span className="linkedin-post-number">
                  {String(post.id).padStart(2, '0')}
                </span>
              </div>
              <a
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View LinkedIn post: ${post.title}`}
                className="linkedin-post-image-link"
              >
                <img src={post.image} alt={post.title} className="linkedin-post-image" />
              </a>
              <div className="linkedin-post-meta">
                <h2>{post.title}</h2>
                <a href={post.url} target="_blank" rel="noopener noreferrer" className="linkedin-post-link">
                  View post <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};  

export default LinkedInPosts;
