<script>
(function() {
    function forcarPreenchimento() {
        const urlParams = new URLSearchParams(window.location.search);
        
        // Lista de campos que você confirmou no HTML que existem
        const campos = [
            'utm_source', 'utm_medium', 'utm_campaign', 
            'utm_content', 'utm_term', 'gclid', 'fbclid', 'lp'
        ];

        campos.forEach(param => {
            const valor = urlParams.get(param);
            if (valor) {
                // O Elementor gera o name como form_fields[nome_do_campo]
                const input = document.querySelector(`input[name="form_fields[${param}]"]`) || 
                              document.getElementById(`form-field-${param}`);
                
                if (input) {
                    input.value = valor;
                    console.log('Captura Manual: ' + param + ' = ' + valor);
                }
            }
        });

        // Preenche a URL da página para o Lead saber de onde veio
        const inputUrl = document.querySelector('input[name="form_fields[page_url]"]');
        if (inputUrl) inputUrl.value = window.location.href;
    }

    // Roda no carregamento e após um pequeno delay (garantia contra lentidão do CORS)
    window.addEventListener('load', forcarPreenchimento);
    setTimeout(forcarPreenchimento, 1000);
})();
</script>
