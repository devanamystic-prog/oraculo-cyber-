"""Ponte de compatibilidade para o caminho antigo configurado no Streamlit Cloud.

O Streamlit Cloud atualiza os arquivos com git pull sem reiniciar o processo, e
um ``from app import main`` simples manteria o módulo ``app`` antigo em
``sys.modules`` (a versão velha da página continuava no ar). Por isso o módulo
é recarregado a cada execução, e o Cloud passa a mostrar sempre o app.py atual.
"""

import importlib
import sys

_module = sys.modules.get("app")
if _module is None:
    import app as _module
else:
    _module = importlib.reload(_module)

if __name__ == "__main__":
    _module.main()
