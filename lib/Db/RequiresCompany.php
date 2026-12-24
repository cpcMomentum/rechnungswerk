<?php

declare(strict_types=1);

/**
 * SPDX-FileCopyrightText: 2026 cpcMomentum
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

namespace OCA\Rechnungswerk\Db;

use OCP\AppFramework\Db\Entity;

/** The unique number index ignores rows without a company, so none may ever be written. */
trait RequiresCompany {

	#[\Override]
	public function insert(Entity $entity): Entity {
		if ($entity->getCompanyId() === null) {
			throw new \LogicException($entity::class . ' needs a company');
		}
		return parent::insert($entity);
	}
}
