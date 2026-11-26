import * as fs from "node:fs";
import * as path from "node:path";

// How Many Tabs Do You Have Open? — jawaban jujur saya: 1 tab.
// Program ini menulis satu digit itu ke entry.txt, byte-exact,
// tanpa newline di akhir, supaya lolos gate bounty (1-5 karakter,
// digit saja, bukan hanya whitespace).

const ANSWER = "1";

function checkAnswer(value: string): void {
  if (value.length < 1 || value.length > 5) {
    throw new Error("answer must be 1-5 characters");
  }
  if (value.trim().length === 0) {
    throw new Error("answer must not be only whitespace");
  }
  if (!/^[0-9]+$/.test(value)) {
    throw new Error("answer must be digits only");
  }
}

function main(): void {
  checkAnswer(ANSWER);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ||
    process.env.MAKEFUN_OUTPUT ||
    "/output";
  const target = path.join(outDir, "entry.txt");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(target, ANSWER, "utf8");
  // Verifikasi ulang: baca kembali dan pastikan byte-nya sama persis.
  const written = fs.readFileSync(target, "utf8");
  if (written !== ANSWER) {
    throw new Error("verification failed: written bytes differ");
  }
  if (written.endsWith("\n") || written.endsWith("\r")) {
    throw new Error("verification failed: trailing newline found");
  }
  if (Buffer.byteLength(written, "utf8") !== ANSWER.length) {
    throw new Error("verification failed: byte length differs");
  }
}

main();
