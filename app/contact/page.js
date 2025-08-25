export default function Contact() {
  return (
    <div className="p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <p className="text-lg text-center max-w-2xl">
        Have questions or feedback? We would love to hear from you! Reach out to us using the
        information below.
      </p>
      <div className="mt-6 text-center">
        <p>Email: <a href="mailto:support@weatherapp.com" className="text-blue-500 hover:underline">support@weatherapp.com</a></p>
        <p>Phone: <a href="tel:+1234567890" className="text-blue-500 hover:underline">+1 234 567 890</a></p>
        <p className="mt-4">Follow us on social media:</p>
        <div className="flex gap-4 justify-center mt-2">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Facebook</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">Twitter</a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-500 hover:underline">Instagram</a>
        </div>
      </div>
    </div>
  );
}
