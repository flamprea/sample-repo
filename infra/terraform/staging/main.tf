# Staging environment — safe for automated plans in CI

terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

variable "environment" {
  default = "staging"
}

variable "billing_api_desired_count" {
  default = 2
}

output "environment" {
  value = var.environment
}

resource "aws_ecs_cluster" "billing" {
  name = "acme-billing-${var.environment}"
}
