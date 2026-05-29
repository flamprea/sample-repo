FROM python:3.12-slim
WORKDIR /app
COPY lib/py-common /app/lib/py-common
COPY services/ledger-worker /app/services/ledger-worker
RUN pip install -e /app/lib/py-common -e /app/services/ledger-worker
CMD ["python", "-m", "ledger_worker.worker"]
