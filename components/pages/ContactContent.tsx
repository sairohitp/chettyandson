// components/pages/ContactContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface ContactContentProps {
  setActiveView: (view: View) => void;
}

const ContactCard: React.FC<{ icon: string; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
  <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col">
    <div className="flex items-center gap-4 mb-3">
      <div className="flex-shrink-0 w-12 h-12 bg-white border border-gray-200 rounded-full flex items-center justify-center">
        <i data-feather={icon} className="w-6 h-6 text-gray-700"></i>
      </div>
      <h3 className="text-xl">{title}</h3>
    </div>
    <div className="text-gray-700 flex-grow space-y-2">{children}</div>
  </div>
);

const GrievanceAccordion: React.FC<{
  level: number;
  title: string;
  email: string;
  phone: string;
  timeframe: string;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ level, title, email, phone, timeframe, isOpen, onToggle }) => (
  <li className="border-b border-gray-200 last:border-b-0">
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50/50 transition-colors duration-200"
      aria-expanded={isOpen}
      aria-controls={`grievance-content-${level}`}
    >
      <div className="flex items-center">
        <div className="flex-shrink-0 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-700 mr-4">
          {level}
        </div>
        <h4 className="font-bold text-lg">{title}</h4>
      </div>
      <i
        data-feather={isOpen ? 'chevron-up' : 'chevron-down'}
        className="w-6 h-6 text-gray-500 flex-shrink-0"
      ></i>
    </button>
    <div
      id={`grievance-content-${level}`}
      className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40' : 'max-h-0'}`}
    >
      <div className="p-4 pl-16 bg-gray-50 border-t border-gray-200 space-y-2">
        <p className="text-gray-700 font-semibold font-mono">
            Phone: {phone}
        </p>
        <p className="text-gray-700">
          Email: <a href={`mailto:${email}`} className="text-blue-900 hover:underline">{email}</a>
        </p>
        <p className="text-sm text-gray-500 mt-1">Expected Turnaround: {timeframe}</p>
      </div>
    </div>
  </li>
);

const OfficeLocation: React.FC<{ name: string; isHq?: boolean; address: string[]; email: string; phone: string; }> = ({ name, isHq, address, email, phone }) => (
    <div className="p-6 border border-gray-200 bg-gray-50/50 flex flex-col">
        <h4 className="font-bold text-lg">{name} {isHq && <span className="text-xs font-normal text-gray-500">(HQ)</span>}</h4>
        <p className="mt-2 leading-relaxed text-gray-700 flex-grow">
            {address.map(line => <React.Fragment key={line}>{line}<br/></React.Fragment>)}
        </p>
        <div className="mt-3 font-semibold space-y-1">
            <p className="font-mono">{phone}</p>
            <p><a href={`mailto:${email}`} className="text-blue-900 hover:underline">{email}</a></p>
        </div>
    </div>
);

const ContactContent: React.FC<ContactContentProps> = ({ setActiveView }) => {
    const [formState, setFormState] = React.useState({ name: '', email: '', topic: 'General Inquiry', message: '' });
    const [submitted, setSubmitted] = React.useState(false);
    const [openGrievanceLevel, setOpenGrievanceLevel] = React.useState<number | null>(null);

    const handleGrievanceToggle = (level: number) => {
        setOpenGrievanceLevel(prevLevel => (prevLevel === level ? null : level));
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormState(prevState => ({ ...prevState, [name]: value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };
    
    const offices = [
        { name: 'New York, USA', isHq: true, address: ['30 Hudson Yards, Floor 77', 'New York, NY 10001'], email: 'corporate@chettyandson.com', phone: '(212) 555-1400' },
        { name: 'London, UK', address: ['The Shard', '32 London Bridge St', 'London SE1 9SG'], email: 'emea@chettyandson.com', phone: '+44 20 7123 4567' },
        { name: 'Dubai, UAE', address: ['Burj Khalifa', '1 Sheikh Mohammed bin Rashid Blvd', 'Dubai'], email: 'mea@chettyandson.com', phone: '+971 4 555 7890' },
        { name: 'Mumbai, India', address: ['Jio World Centre', 'Bandra Kurla Complex', 'Mumbai 400051'], email: 'apac@chettyandson.com', phone: '+91 22 3555 1000' },
        { name: 'Singapore', address: ['Marina Bay Financial Centre', '8 Marina Blvd', 'Singapore 018981'], email: 'sea@chettyandson.com', phone: '+65 6500 8888' },
        { name: 'Sydney, Australia', address: ['International Towers, T2', '200 Barangaroo Avenue', 'Sydney NSW 2000'], email: 'australia@chettyandson.com', phone: '+61 2 8200 5000' },
    ];

  return (
    <ContentSection title={View.Contact}>
        <p className="text-xl leading-relaxed text-gray-800 -mt-4 mb-12">
            We are a global, multi-faceted organization committed to being accessible and responsive. This central hub is designed to direct your inquiry to the right team, ensuring a timely and accurate response, no matter where you are in the world.
        </p>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Primary Contact Directory</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <ContactCard icon="phone" title="General Inquiries">
                    <p>For all general questions about the firm.</p>
                    <p className="font-semibold font-mono">(212) 555-1400</p>
                    <a href="mailto:info@chettyandson.com" className="text-blue-900 hover:underline">info@chettyandson.com</a>
                </ContactCard>
                <ContactCard icon="trending-up" title="Investor Relations">
                    <p>For shareholders and investment analysts.</p>
                    <p className="font-semibold font-mono">(212) 555-1401</p>
                    <a href="mailto:ir@chettyandson.com" className="text-blue-900 hover:underline">ir@chettyandson.com</a>
                </ContactCard>
                 <ContactCard icon="send" title="Media Room">
                    <p>For press and media inquiries.</p>
                    <p className="font-semibold font-mono">(212) 555-1402</p>
                    <a href="mailto:media@chettyandson.com" className="text-blue-900 hover:underline">media@chettyandson.com</a>
                </ContactCard>
                <ContactCard icon="briefcase" title="Career Opportunities">
                    <p>To inquire about joining our team.</p>
                     <p className="font-semibold font-mono">(212) 555-1403</p>
                    <a href="mailto:careers@chettyandson.com" className="text-blue-900 hover:underline">careers@chettyandson.com</a>
                </ContactCard>
                <ContactCard icon="sunrise" title="Venture Capital">
                    <p>For founders seeking investment.</p>
                    <p className="font-semibold font-mono">(212) 555-1404</p>
                    <a href="mailto:ventures@chettyandson.com" className="text-blue-900 hover:underline">ventures@chettyandson.com</a>
                </ContactCard>
                <ContactCard icon="key" title="Family Trust & Estate">
                    <p>For private legacy planning services.</p>
                    <p className="font-semibold font-mono">(212) 555-1405</p>
                    <a href="mailto:legacy@chettyandson.com" className="text-blue-900 hover:underline">legacy@chettyandson.com</a>
                </ContactCard>
                 <ContactCard icon="globe" title="Concierge Services">
                    <p>24/7 hotline for our VVIP clients.</p>
                    <p className="font-semibold font-mono">(212) 555-1406</p>
                    <a href="mailto:concierge@chettyandson.com" className="text-blue-900 hover:underline">concierge@chettyandson.com</a>
                </ContactCard>
                 <ContactCard icon="link" title="Exchange Partnerships">
                    <p>For inquiries about exchange integration.</p>
                    <p className="font-semibold font-mono">(212) 555-1407</p>
                    <a href="mailto:partnerships@chettyandson.com" className="text-blue-900 hover:underline">partnerships@chettyandson.com</a>
                </ContactCard>
                 <ContactCard icon="award" title="Memberships">
                    <p>For exchange membership inquiries.</p>
                    <p className="font-semibold font-mono">(212) 555-1408</p>
                    <a href="mailto:memberships@chettyandson.com" className="text-blue-900 hover:underline">memberships@chettyandson.com</a>
                </ContactCard>
            </div>
             <div className="mt-8 p-6 border border-gray-200 bg-gray-50/50 flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-white border border-gray-200 rounded-full mx-auto flex items-center justify-center">
                        <i data-feather="message-square" className="w-12 h-12 text-gray-700"></i>
                    </div>
                </div>
                <div className="flex-grow">
                    <h3 className="text-2xl">Need Immediate Assistance?</h3>
                    <p className="mt-3 text-gray-700">
                        Our 24/7 AI-Powered Assistant can help answer common questions, provide automated support, and direct you to the right resources instantly.
                    </p>
                    <button className="text-white bg-blue-900 hover:bg-black font-semibold mt-4 flex items-center px-4 py-2 rounded-sm">
                        Launch Support Assistant
                        <i data-feather="external-link" className="w-4 h-4 ml-2"></i>
                    </button>
                </div>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Our Global Offices</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {offices.map(office => (
                    <OfficeLocation key={office.name} {...office} />
                ))}
            </div>
            <div className="text-center mt-8">
                <button
                    onClick={() => setActiveView(View.GlobalOffices)}
                    className="text-blue-900 hover:underline font-semibold inline-flex items-center"
                >
                    View Interactive Office Map & Details
                    <i data-feather="arrow-right" className="w-4 h-4 ml-1"></i>
                </button>
            </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Formal Correspondence & Grievance Redressal</h3>
            <div className="flex flex-col space-y-12">
                <div>
                    <h4 className="font-bold text-xl mb-4">Regulatory & Compliance</h4>
                    <p className="text-gray-700">
                        For inquiries from government bodies, regulatory agencies, or for matters related to legal compliance, please contact our Office of the General Counsel.
                    </p>
                    <div className="mt-2 font-semibold space-y-1">
                       <p className="font-mono">(212) 555-1409</p>
                       <p><a href="mailto:compliance@chettyandson.com" className="text-blue-900 hover:underline">compliance@chettyandson.com</a></p>
                    </div>
                </div>
                <div>
                     <h4 className="font-bold text-xl mb-4">Grievance Redressal Mechanism</h4>
                     <p className="text-gray-700 mb-6">
                        We are committed to resolving all client concerns. Please follow the escalation path below by clicking on the respective level to view contact details.
                    </p>
                    <ul className="border border-gray-200 rounded-sm">
                        <GrievanceAccordion 
                            level={1} 
                            title="Level 1 Grievance Officer" 
                            email="grievanceofficer@chettyandson.com"
                            phone="(212) 555-1410"
                            timeframe="3 Business Days" 
                            isOpen={openGrievanceLevel === 1}
                            onToggle={() => handleGrievanceToggle(1)}
                        />
                        <GrievanceAccordion 
                            level={2} 
                            title="Level 2 Grievance Officer" 
                            email="seniorgrievanceofficer@chettyandson.com"
                            phone="(212) 555-1411"
                            timeframe="5 Business Days" 
                            isOpen={openGrievanceLevel === 2}
                            onToggle={() => handleGrievanceToggle(2)}
                        />
                         <GrievanceAccordion 
                            level={3} 
                            title="Level 3 Grievance Officer" 
                            email="chiefgrievanceofficer@chettyandson.com"
                            phone="(212) 555-1412"
                            timeframe="7 Business Days" 
                            isOpen={openGrievanceLevel === 3}
                            onToggle={() => handleGrievanceToggle(3)}
                        />
                    </ul>
                </div>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Connect With Us</h3>
            <div className="flex justify-center items-center gap-6">
                <a href="#" aria-label="LinkedIn" className="text-gray-600 hover:text-black"><i data-feather="linkedin" className="w-8 h-8"></i></a>
                <a href="#" aria-label="Twitter" className="text-gray-600 hover:text-black"><i data-feather="twitter" className="w-8 h-8"></i></a>
            </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200">
            <h3 className="mb-8 text-2xl text-center">Send a Direct Message</h3>
            {submitted ? (
                 <div className="p-6 bg-green-50 border border-green-200 text-center">
                    <h3 className="text-xl font-bold text-green-800">Message Sent Successfully</h3>
                    <p className="mt-2 text-gray-700">Thank you for contacting us. Your message has been routed to the appropriate department, and a member of our team will respond shortly.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6 p-8 border border-gray-200 bg-gray-50/50">
                    <div>
                        <label htmlFor="name" className="block text-base font-semibold mb-2">Full Name</label>
                        <input type="text" name="name" id="name" required value={formState.name} onChange={handleInputChange} className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-base font-semibold mb-2">Email Address</label>
                        <input type="email" name="email" id="email" required value={formState.email} onChange={handleInputChange} className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900" />
                    </div>
                     <div>
                        <label htmlFor="topic" className="block text-base font-semibold mb-2">Topic of Inquiry</label>
                        <select name="topic" id="topic" required value={formState.topic} onChange={handleInputChange} className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900">
                            <option>General Inquiry</option>
                            <option>Investor Relations</option>
                            <option>Media Inquiry</option>
                            <option>Career Opportunity</option>
                            <option>Venture Pitch</option>
                            <option>Client Support</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-base font-semibold mb-2">Message</label>
                        <textarea name="message" id="message" rows={6} required value={formState.message} onChange={handleInputChange} className="text-base w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-900" />
                    </div>
                     <button type="submit" className="w-full bg-blue-900 text-white font-semibold px-6 py-3 rounded-sm hover:bg-black transition-colors duration-200 text-lg">
                        Submit Message
                    </button>
                </form>
            )}
        </div>
    </ContentSection>
  );
};

export default ContactContent;