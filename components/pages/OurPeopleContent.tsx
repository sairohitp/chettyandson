import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  sebi?: string;
  nse?: string;
}

interface TeamMemberProps {
  name: string;
  title: string;
  children: React.ReactNode;
  socials?: SocialLinks;
}

const TeamMember: React.FC<TeamMemberProps> = ({ name, title, children, socials }) => (
  <div className="py-6 border-b border-gray-200">
    <h3>{name}</h3>
    <p className="text-lg text-gray-600 mb-3">{title}</p>
    <p className="text-gray-800">{children}</p>
    {(socials?.linkedin || socials?.twitter || socials?.sebi || socials?.nse) && (
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        {socials.linkedin && (
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline text-base font-semibold transition-colors duration-200">
            LinkedIn
          </a>
        )}
        {socials.twitter && (
          <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline text-base font-semibold transition-colors duration-200">
            Twitter
          </a>
        )}
         {socials.sebi && (
          <a href={socials.sebi} target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline text-base font-semibold transition-colors duration-200">
            SEBI Profile
          </a>
        )}
        {socials.nse && (
          <a href={socials.nse} target="_blank" rel="noopener noreferrer" className="text-blue-900 hover:underline text-base font-semibold transition-colors duration-200">
            NSE Profile
          </a>
        )}
      </div>
    )}
  </div>
);

const OurPeopleContent: React.FC = () => {
  return (
    <ContentSection title={View.OurPeople}>
      <p className="mb-8">
        Our firm is led by a dedicated team of professionals with decades of experience in disciplined capital allocation and business management. Our decentralized structure empowers the managers of our operating businesses, while the corporate office, led by the Chetty family, focuses on major capital allocation decisions and nurturing a culture of integrity and long-term thinking.
      </p>
      <div className="space-y-4">
        <TeamMember name="A. Chetty" title="Chairman of the Board" socials={{ linkedin: '#', twitter: '#', sebi: '#', nse: '#' }}>
          Mr. Chetty founded the firm in 1970 and has served as Chairman since its inception. His investment philosophy, articulated in his annual letters to shareholders, guides the firm's long-term strategy. He is responsible for the company's major investment decisions and capital allocation strategy.
        </TeamMember>
        <TeamMember name="K. Chetty" title="Chief Executive Officer" socials={{ linkedin: '#', twitter: '#', sebi: '#', nse: '#' }}>
          As CEO, K. Chetty oversees the operations of the firm's diverse subsidiaries and works closely with their management teams. With over 25 years of experience within the company, he ensures that the firm's core principles are upheld across all business units.
        </TeamMember>
        <TeamMember name="S. Iyer" title="Chief Financial Officer" socials={{ linkedin: '#', twitter: '#', sebi: '#', nse: '#' }}>
          Ms. Iyer is responsible for the firm's financial reporting, treasury functions, and internal controls. Prior to joining Chetty & Son, she was a partner at a major accounting firm and brings extensive experience in financial oversight and risk management.
        </TeamMember>
         <TeamMember name="J. Rao" title="General Counsel & Corporate Secretary" socials={{ linkedin: '#', twitter: '#', sebi: '#', nse: '#' }}>
          Mr. Rao oversees all legal, regulatory, and corporate governance matters for the firm. He plays a critical role in structuring acquisitions and ensuring compliance across our operating companies.
        </TeamMember>
      </div>
    </ContentSection>
  );
};

export default OurPeopleContent;