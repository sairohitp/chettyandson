// components/pages/InternationalContent.tsx
import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';

interface InternationalContentProps {
    title: string;
}

const Office: React.FC<{ name: string, address: string[], contact: string, phone: string, locationQuery: string }> = ({ name, address, contact, phone, locationQuery }) => (
    <div className="py-6 border-b border-gray-200 flex flex-col md:flex-row justify-between md:items-center gap-6">
        <div className="flex-grow">
            <h3>{name}</h3>
            <p className="mt-2 leading-relaxed">
                {address.map(line => <React.Fragment key={line}>{line}<br/></React.Fragment>)}
            </p>
            <div className="mt-3 font-semibold space-y-1">
                <p className="font-mono">{phone}</p>
                <p><a href={`mailto:${contact}`} className="text-blue-900 hover:underline">{contact}</a></p>
            </div>
        </div>
        <div className="w-full md:w-1/3 h-48 flex-shrink-0">
            <iframe
                className="w-full h-full border-0 rounded-sm"
                loading="lazy"
                allowFullScreen
                src={`https://maps.google.com/maps?q=${encodeURIComponent(locationQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                title={`Map of ${name}`}
            ></iframe>
        </div>
    </div>
);

const ExchangePartner: React.FC<{ name: string, region: string }> = ({ name, region }) => (
    <li className="py-3 border-b border-gray-100 flex justify-between items-center">
        <span className="font-semibold">{name}</span>
        <span className="text-gray-600">{region}</span>
    </li>
);

const RegionalContent: React.FC<{regionName: string, children: React.ReactNode}> = ({regionName, children}) => (
    <div className="space-y-4 text-gray-800">
        <p>
            Our strategic focus in {regionName} is on providing robust market access, fostering local partnerships, and delivering risk management solutions tailored to the unique economic landscape of the region. We are committed to supporting the growth and development of these dynamic markets.
        </p>
        <div className="mt-8 pt-8 border-t border-gray-200">
             <h3 className="mb-4">Key Offices in the Region</h3>
             {children}
        </div>
    </div>
);

const InternationalContent: React.FC<InternationalContentProps> = ({ title }) => {

    const renderPageContent = () => {
        switch(title) {
            case View.GlobalOffices:
                return (
                    <>
                        <p className="mb-8 text-gray-700">
                            Our global presence enables us to serve clients, identify investment opportunities, and engage with markets worldwide. Below are the contact details for our principal international offices.
                        </p>
                        <div className="space-y-4">
                            <Office 
                                name="London, United Kingdom" 
                                address={['The Shard', '32 London Bridge St', 'London SE1 9SG']} 
                                contact="emea@chettyandson.com"
                                phone="+44 20 7123 4567"
                                locationQuery="The Shard, London, UK"
                            />
                            <Office 
                                name="Mumbai, India" 
                                address={['Jio World Centre', 'Bandra Kurla Complex', 'Mumbai 400051']} 
                                contact="apac@chettyandson.com"
                                phone="+91 22 3555 1000"
                                locationQuery="Jio World Centre, Mumbai, India"
                            />
                            <Office 
                                name="Singapore" 
                                address={['Marina Bay Financial Centre', '8 Marina Blvd', 'Singapore 018981']} 
                                contact="sea@chettyandson.com" 
                                phone="+65 6500 8888"
                                locationQuery="Marina Bay Financial Centre, Singapore"
                            />
                            <Office 
                                name="Dubai, UAE" 
                                address={['Burj Khalifa', '1 Sheikh Mohammed bin Rashid Blvd', 'Dubai']} 
                                contact="mea@chettyandson.com" 
                                phone="+971 4 555 7890"
                                locationQuery="Burj Khalifa, Dubai, UAE"
                            />
                            <Office 
                                name="Sydney, Australia" 
                                address={['International Towers, Tower 2', '200 Barangaroo Avenue', 'Sydney NSW 2000']} 
                                contact="australia@chettyandson.com"
                                phone="+61 2 8200 5000"
                                locationQuery="International Towers, Barangaroo, Sydney"
                            />
                        </div>
                    </>
                );
            case View.PartnerExchanges:
                return (
                    <>
                        <p className="mb-8 text-gray-700">
                           We maintain strong relationships with leading exchanges around the globe to enhance market access and liquidity for our clients. Our partnerships are built on a shared commitment to market integrity and innovation.
                        </p>
                        <ul className="space-y-2">
                            <ExchangePartner name="Bolsa de Mercadorias & Futuros (B3)" region="Brazil" />
                            <ExchangePartner name="Dubai Mercantile Exchange (DME)" region="UAE" />
                            <ExchangePartner name="Korea Exchange (KRX)" region="South Korea" />
                            <ExchangePartner name="Singapore Exchange (SGX)" region="Singapore" />
                            <ExchangePartner name="Tokyo Commodity Exchange (TOCOM)" region="Japan" />
                        </ul>
                    </>
                );
            case View.InternationalLatinAmerica:
                 return (
                    <RegionalContent regionName="Latin America">
                        <p className="text-gray-700">Operations in this region are coordinated through our partner exchanges.</p>
                        <ExchangePartner name="Bolsa de Mercadorias & Futuros (B3)" region="Brazil" />
                    </RegionalContent>
                );
            case View.InternationalEMEA:
                return (
                    <RegionalContent regionName="Europe, the Middle East, and Africa">
                         <div className="space-y-4">
                            <Office name="London, United Kingdom" address={['The Shard', '32 London Bridge St', 'London SE1 9SG']} contact="emea@chettyandson.com" phone="+44 20 7123 4567" locationQuery="The Shard, London, UK"/>
                            <Office name="Dubai, UAE" address={['Burj Khalifa', '1 Sheikh Mohammed bin Rashid Blvd', 'Dubai']} contact="mea@chettyandson.com" phone="+971 4 555 7890" locationQuery="Burj Khalifa, Dubai, UAE"/>
                        </div>
                    </RegionalContent>
                );
            case View.InternationalAsiaPacific:
                 return (
                    <RegionalContent regionName="the Asia-Pacific">
                         <div className="space-y-4">
                             <Office name="Mumbai, India" address={['Jio World Centre', 'Bandra Kurla Complex', 'Mumbai 400051']} contact="apac@chettyandson.com" phone="+91 22 3555 1000" locationQuery="Jio World Centre, Mumbai, India"/>
                            <Office name="Singapore" address={['Marina Bay Financial Centre', '8 Marina Blvd', 'Singapore 018981']} contact="sea@chettyandson.com" phone="+65 6500 8888" locationQuery="Marina Bay Financial Centre, Singapore"/>
                            <Office name="Sydney, Australia" address={['International Towers, Tower 2', '200 Barangaroo Avenue', 'Sydney NSW 2000']} contact="australia@chettyandson.com" phone="+61 2 8200 5000" locationQuery="International Towers, Barangaroo, Sydney"/>
                        </div>
                    </RegionalContent>
                );
            default:
                return <p>Content coming soon.</p>;
        }
    };

  return (
    <ContentSection title={title}>
      {renderPageContent()}
    </ContentSection>
  );
};

export default InternationalContent;