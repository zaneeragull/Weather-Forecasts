export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white p-4 shadow-md mt-6 bottom-0 fixed w-full ">
      <div className="container mx-auto text-center">
        <p>&copy; {new Date().getFullYear()} Weather App. All rights reserved.</p>
      </div>
    </footer>
  );
}
