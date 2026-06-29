import { signedUrlProviderFactory } from '../documents.module';
import { AzureSignedUrlProvider } from './azure-signed-url-provider';
import { GcsSignedUrlProvider } from './gcs-signed-url-provider';
import { NotConfiguredSignedUrlProvider } from './not-configured.signed-url-provider';
import { S3SignedUrlProvider } from './s3-signed-url-provider';

describe('signed URL provider factory', () => {
  const originalProvider = process.env.SIGNED_URL_PROVIDER;

  afterEach(() => {
    if (originalProvider === undefined) {
      delete process.env.SIGNED_URL_PROVIDER;
    } else {
      process.env.SIGNED_URL_PROVIDER = originalProvider;
    }
  });

  it('selects the S3 provider when configured', () => {
    process.env.SIGNED_URL_PROVIDER = 's3';

    expect(signedUrlProviderFactory()).toBe(S3SignedUrlProvider);
  });

  it('selects the GCS provider when configured', () => {
    process.env.SIGNED_URL_PROVIDER = 'gcs';

    expect(signedUrlProviderFactory()).toBe(GcsSignedUrlProvider);
  });

  it('selects the Azure provider when configured', () => {
    process.env.SIGNED_URL_PROVIDER = 'azure';

    expect(signedUrlProviderFactory()).toBe(AzureSignedUrlProvider);
  });

  it('falls back to the not-configured provider by default', () => {
    delete process.env.SIGNED_URL_PROVIDER;

    expect(signedUrlProviderFactory()).toBe(NotConfiguredSignedUrlProvider);
  });
});
