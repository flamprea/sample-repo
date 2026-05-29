FROM python:3.12-slim
WORKDIR /app
COPY lib/py-common /app/lib/py-common
COPY services/billing-api /app/services/billing-api
RUN pip install -e /app/lib/py-common -e /app/services/billing-api
ENV PYTHONPATH=/app/generated/proto/python
EXPOSE 8080
CMD ["uvicorn", "billing_api.main:app", "--host", "0.0.0.0", "--port", "8080"]
