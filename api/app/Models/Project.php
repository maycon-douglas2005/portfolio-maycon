<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Attributes\Fillable;

#[Fillable(['title', 'description', 'img_path', 'stack', 'repository', 'url'])]
class Project extends Model
{
    //
}
