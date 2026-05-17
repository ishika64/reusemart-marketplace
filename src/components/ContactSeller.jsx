import { FaEnvelope, FaPhone } from "react-icons/fa";

const ContactSeller = ({ seller, contact, phone, product }) => {
  const subject = encodeURIComponent(`Interested in ${product}`);

  const body = encodeURIComponent(
    `Hi ${seller},

I am interested in your product: ${product}.
Please share more details.

Thanks`,
  );

  return (
    <div className="mt-5">
      <p className="font-semibold text-slate-800 mb-3">Seller: {seller}</p>

      <div className="flex gap-3">
        <a
          href={`mailto:${contact}?subject=${subject}&body=${body}`}
          className="flex-1 bg-blue-600 hover:bg-blue-700 transition text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
        >
          <FaEnvelope />
          Email Seller
        </a>

        <a
          href={`tel:${phone}`}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 transition text-white py-3 rounded-xl flex items-center justify-center gap-2 font-semibold"
        >
          <FaPhone />
          {phone}
        </a>
      </div>
    </div>
  );
};

export default ContactSeller;
