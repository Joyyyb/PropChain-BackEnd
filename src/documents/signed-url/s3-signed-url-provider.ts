// @ts-nocheck

import { Injectable } from '@nestjs/common';
import {
  SignedUrlProvider,
  SignedUrlRequest,
  SignedUrlResponse,
} from './signed-url-provider.interface';

/**
 * No-op AWS S3 signed URL provider shell.
 * Integrators can replace this implementation with real S3 signed URL logic.
 */
@Injectable()
export class S3SignedUrlProvider implements SignedUrlProvider {
  isConfigured(): boolean {
    return true;
  }

  async getSignedUrl(req: SignedUrlRequest): Promise<SignedUrlResponse> {
    const expiresAt = new Date(
      Date.now() + (req.expiresInSeconds ?? 300) * 1000,
    );

    return {
      url: req.objectKey,
      expiresAt,
      objectKey: req.objectKey,
    };
  }
}
