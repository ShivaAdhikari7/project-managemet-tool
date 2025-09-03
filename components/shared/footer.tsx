export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className=" bg-background">
      <div className="container px-4 py-6">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {currentYear} Avinto. All rights reserved
        </p>
      </div>
    </footer>
  );
}
