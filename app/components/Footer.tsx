export function Footer() {
  return (
    <footer className="flex items-center justify-center border-t border-zinc-200 bg-white px-6 py-6 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        &copy; {new Date().getFullYear()} Boilerplate. Todos os direitos reservados.
      </p>
    </footer>
  );
}
