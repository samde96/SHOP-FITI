import { Clock, Mail, MapPin, Phone } from "lucide-react";
import React from "react";

interface ContactItem {
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const data: ContactItem[] = [
  {
    title: "Visit Us",
    subtitle: "123 Street, New York, USA",
    icon: MapPin,
  },
  {
    title: "Call Us",
    subtitle: "+1 234 567 890",
    icon: Phone,
  },
  {
    title: "Working Hours",
    subtitle: "8am - 5pm",
    icon: Clock,
  },
  {
    title: "Email Us",
    subtitle: "creativeaglemedia@gmail.com",
    icon: Mail,
  },
];

const FooterTop: React.FC = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-b">
      {data.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className="flex items-center gap-4 group hover:bg-gray-50 p-4 transition-colors"
          >
            <Icon className="h-6 w-6 text-gray-500 group-hover:text-primary transition-colors hoverEffect" />
            <div>
              <h3 className="font-semibold text-gray-800 group-hover:text-shadow-blue-800 transition-colors hoverEffect">
                {item.title}
              </h3>
              <p>{item.subtitle}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FooterTop;
