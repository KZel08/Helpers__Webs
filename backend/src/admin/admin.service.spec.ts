import { Test, TestingModule } from '@nestjs/testing';
import { AdminService } from './admin.service';
import { PrismaService } from '../prisma/prisma.service';
import { ServiceRequestsService } from '../service-requests/service-requests.service';
import { CategoriesService } from '../categories/categories.service';
import { ServicesRepository } from '../services/services.repository';
import { VerificationStatus } from '@prisma/client';

describe('AdminService', () => {
  let service: AdminService;
  let prisma: { helperProfile: { findMany: jest.Mock } };

  const mockPrisma = () => ({
    helperProfile: {
      findMany: jest.fn(),
    },
  });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AdminService,
        { provide: PrismaService, useFactory: mockPrisma },
        { provide: ServiceRequestsService, useValue: {} },
        { provide: CategoriesService, useValue: {} },
        { provide: ServicesRepository, useValue: {} },
      ],
    }).compile();

    service = module.get(AdminService);
    prisma = module.get(PrismaService);
  });

  describe('getHelpers', () => {
    it('should return only verified helpers with id and user fields', async () => {
      const helpers = [
        { id: 'h-1', user: { firstName: 'Ada', lastName: 'Lovelace', email: 'ada@example.com' } },
      ];
      prisma.helperProfile.findMany.mockResolvedValue(helpers);

      const result = await service.getHelpers();

      expect(result).toBe(helpers);
      expect(prisma.helperProfile.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: { verificationStatus: VerificationStatus.VERIFIED },
          select: {
            id: true,
            user: {
              select: {
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        }),
      );
    });
  });
});
