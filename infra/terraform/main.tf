terraform {
  required_version = ">= 1.6.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  type    = string
  default = "ap-south-1"
}

variable "environment" {
  type    = string
  default = "production"
}

# Secrets Management (AWS Secrets Manager)
resource "aws_secretsmanager_secret" "backend_env" {
  name                    = "helpers/${var.environment}/backend-env"
  recovery_window_in_days = 7
}

# Managed PostgreSQL (Multi-AZ + Automated Backups + Encryption at Rest)
resource "aws_db_instance" "postgres" {
  identifier              = "helpers-${var.environment}-db"
  engine                  = "postgres"
  engine_version          = "16"
  instance_class          = "db.t4g.micro"
  allocated_storage       = 20
  storage_encrypted       = true
  multi_az                = true
  backup_retention_period = 7
  skip_final_snapshot     = false
  deletion_protection     = true
  db_name                 = "helpers"
  username                = "helpers_admin"
  manage_master_user_password = true
}
