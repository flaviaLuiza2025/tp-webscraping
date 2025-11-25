  <script>
    const proxy = "https://cors-anywhere.herokuapp.com/";
    const url = proxy + "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=237";

    async function scrape() {
      const res = await fetch(url);
      const html = await res.text();

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      // Nome da unidade
      const unidade = doc.querySelector("h3")?.textContent.trim();

      // Endereço / contato
      const paragrafos = [...doc.querySelectorAll("p")]
        .map(p => p.textContent.trim())
        .filter(t => t.includes("CEP") || t.includes("Tel") || t.includes("Av."))
        .join(" | ");

      // Cursos
      const cursos = [...doc.querySelectorAll("ul li")].map(li =>
        li.textContent.replace(/\s+/g, " ").trim()
      );

      document.getElementById("resultado").textContent =
        JSON.stringify({ unidade, paragrafos, cursos }, null, 2);
    }

    scrape();
  </script>