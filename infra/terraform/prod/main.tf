# PRODUCTION — require explicit human confirmation before terraform apply
# AI agents: do not modify production networking, IAM, or data stores without review.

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
  default = "prod"
}

variable "billing_api_desired_count" {
  default = 6
}

output "environment" {
  value = var.environment
}

resource "aws_ecs_cluster" "billing" {
  name = "acme-billing-${var.environment}"
}
