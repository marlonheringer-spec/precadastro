# Rumo da Terra

**Pré-cadastro territorial de comunidades tradicionais.**

App para o **reconhecimento inicial de territórios de povos e comunidades tradicionais**, feito pela própria comunidade. Funciona **sem internet** depois de aberto uma vez.

**Acesse:** https://marlonheringer-spec.github.io/precadastro/

## O que faz

- **Ficha da comunidade:** identificação, segmento, usos do território, conflitos, demandas e registro do consentimento (consulta livre, prévia e informada, Convenção 169 da OIT).
- **Perímetro:** caminhamento com o GPS do celular (média de leituras por vértice), importação de KML/KMZ, GPX e GeoJSON, ou coordenadas digitadas (lat/long, formato do Google Earth ou UTM).
- **Mapa de fundo offline:** imagem georreferenciada carregada pelo usuário (JPG/PNG + world file, ou KMZ), guardada no aparelho.
- **Mapa falado:** georreferenciamento do croqui da oficina por pontos de controle, com pacote KML para conferir no Google Earth Pro.
- **Checagem:** fechamento, autointerseção, vértices repetidos, segmentos curtos, ângulos agudos, área coerente e limites do Brasil.
- **Precisão:** compara o método de coleta com a finalidade (registro participativo, subsídio técnico, certificação SIGEF).
- **Exportação:** KML (Google Earth), GeoJSON (QGIS/QField), XLSForm (KoboToolbox/ODK Collect), ficha e termo de anuência.

## Instalar no celular

- **Android (Chrome):** abra o endereço e toque em *Instalar no celular* ou no menu ⋮ → *Instalar app*.
- **iPhone (Safari):** Compartilhar → *Adicionar à Tela de Início*.

Abra o app uma vez com internet antes de ir a campo.

## Privacidade

Os dados ficam **somente no aparelho** de quem preenche. O app não tem servidor e não envia nada. A comunidade decide o que exportar e para quem. Faça backup exportando ao fim de cada dia de campo.

## Limites

Pré-cadastro é registro inicial e autodeclarado. **Não é título**, não reconhece domínio ou posse e não substitui os procedimentos do INCRA, FUNAI, órgãos estaduais ou cartório, nem levantamento georreferenciado com ART.

O app não baixa imagens do Google ou da Esri, cujos termos não permitem uso offline. Use imagens livres (CBERS-4A/INPE, Sentinel-2/Copernicus) recortadas no QGIS.

## Sobre

Produto técnico do Mestrado Profissional em Sustentabilidade e Tecnologia Ambiental (IFMG – campus Bambuí), complementar à [Bússola Fundiária](https://claude.ai/artifact/6dYg4woTRMdhBFuzaEiaKB) e à [Plataforma de Territórios Tradicionais (MPF)](https://territoriostradicionais.mpf.mp.br/).

Licença MIT.
